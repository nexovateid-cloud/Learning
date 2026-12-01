// POST /api/inquiry — simpan inquiry pelanggan secara server-side.
// Validasi → rate limit → cegah duplikat → nomor unik → simpan + item → assign RO → (opsional) webhook.
import { db, json, fail, readJson, clean, sha256, clientIpHash, sameOrigin, inquiryNumber, env, handleError, CODE_RE } from "./_lib.mjs";

const WA_RE = /^(\+?62|0)8\d{7,12}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validate(b) {
  const errors = {};
  const c = b.customer || {};
  const out = {
    name: clean(c.name, 120), company: clean(c.company, 160), position: clean(c.position, 120),
    email: clean(c.email, 160).toLowerCase(), whatsapp: clean(c.whatsapp, 24).replace(/[\s-]/g, ""),
    industry: clean(c.industry, 80), city: clean(c.city, 80),
    delivery: clean(b.delivery, 80), participants: clean(b.participants, 40), preferredDate: clean(b.preferredDate, 80),
    location: clean(b.location, 160), level: clean(b.level, 80),
    challenges: clean(b.challenges, 2000, true), outcomes: clean(b.outcomes, 2000, true), additional: clean(b.additional, 2000, true),
    flags: { flex: !!b.flags?.flex, ptbd: !!b.flags?.ptbd, locLater: !!b.flags?.locLater, consult: !!b.flags?.consult },
    sessionId: clean(b.sessionId, 40),
  };
  if (out.name.length < 2) errors.name = "Nama PIC wajib diisi";
  if (out.company.length < 2) errors.company = "Nama perusahaan/instansi wajib diisi";
  if (!WA_RE.test(out.whatsapp)) errors.whatsapp = "Nomor WhatsApp tidak valid";
  if (out.email && !EMAIL_RE.test(out.email)) errors.email = "Format email tidak valid";
  if (b.consent !== true) errors.consent = "Persetujuan diperlukan";
  const items = Array.isArray(b.items) ? b.items.slice(0, 30) : [];
  if (!items.length) errors.items = "Pilih minimal satu program";
  out.items = items.map(i => ({
    code: clean(i.code, 8).toUpperCase(), method: i.method === "Online" ? "Online" : i.method === "Offline" ? "Offline" : "",
    duration: clean(i.duration, 120), participants: clean(i.participants, 40), date: clean(i.date, 40),
    location: clean(i.location, 160), notes: clean(i.notes, 1000, true), batch: Math.min(20, Math.max(1, parseInt(i.batch, 10) || 1)),
    bundle: clean(i.bundle, 160),
  }));
  if (out.items.some(i => !CODE_RE.test(i.code) || !i.method)) errors.items = "Data program tidak valid";
  // normalisasi nomor WA ke format 62xxxx
  out.whatsapp = out.whatsapp.replace(/^\+/, "").replace(/^0/, "62");
  return { data: out, errors };
}

async function notify(payload) {
  const url = env("NOTIFY_WEBHOOK_URL");
  if (!url) return false;
  try {
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 3500);
    const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json", "x-nexovate-secret": env("NOTIFY_WEBHOOK_SECRET") }, body: JSON.stringify(payload), signal: ac.signal });
    clearTimeout(t); return r.ok;
  } catch { return false; }
}

export default async (req, context) => {
  if (req.method !== "POST") return fail(405, "Method not allowed");
  if (!sameOrigin(req)) return fail(403, "Origin tidak diizinkan");
  try {
    const body = await readJson(req);
    if (body.website) return json({ ok: true, inquiryNumber: null, ignored: true }); // honeypot bot
    const { data: d, errors } = validate(body);
    if (Object.keys(errors).length) return fail(400, "Data inquiry belum valid", { fields: errors });

    const sql = db();
    const ipHash = clientIpHash(req, context);
    const limit = parseInt(env("INQUIRY_RATE_LIMIT", "5"), 10);
    const [{ n }] = await sql`select count(*)::int n from inquiries where ip_hash = ${ipHash} and created_at > now() - interval '10 minutes'`;
    if (n >= limit) return fail(429, "Terlalu banyak pengiriman dalam waktu singkat. Coba lagi dalam beberapa menit atau hubungi kami via WhatsApp.");

    const fingerprint = sha256(JSON.stringify([d.whatsapp, d.company.toLowerCase(), d.items.map(i => [i.code, i.method, i.batch])]));
    const [dup] = await sql`select inquiry_number from inquiries where fingerprint = ${fingerprint} and created_at > now() - interval '24 hours' limit 1`;
    if (dup) return json({ ok: true, duplicate: true, inquiryNumber: dup.inquiry_number });

    const codes = [...new Set(d.items.map(i => i.code))];
    const prods = await sql`select id, product_code, program_name from products where product_code in ${sql(codes)} and publication_status = 'published'`;
    const byCode = Object.fromEntries(prods.map(p => [p.product_code, p]));
    const missing = codes.filter(c => !byCode[c]);
    if (missing.length) return fail(400, "Program tidak tersedia: " + missing.join(", "), { fields: { items: "Program tidak tersedia" } });

    const defaultRo = env("DEFAULT_RELATIONSHIP_OFFICER", "Nur Rafiq Setiawan");
    const [ro] = await sql`select id, full_name from relationship_officers where active_status order by (full_name = ${defaultRo}) desc, id limit 1`;

    let number;
    await sql.begin(async tx => {
      for (let attempt = 0; attempt < 5; attempt++) {
        number = inquiryNumber();
        const [exists] = await tx`select 1 from inquiries where inquiry_number = ${number}`;
        if (!exists) break;
      }
      const [inq] = await tx`insert into inquiries ${tx({
        inquiry_number: number, customer_name: d.name, company_name: d.company, position: d.position || null, email: d.email || null,
        whatsapp: d.whatsapp, industry: d.industry || null, city: d.city || null, participant_count: d.participants || null,
        delivery_preference: d.delivery || null, preferred_date: d.preferredDate || null, training_location: d.location || null,
        target_level: d.level || null, organizational_challenges: d.challenges || null, expected_outcomes: d.outcomes || null,
        additional_requirements: d.additional || null, flags: d.flags, relationship_officer_id: ro?.id ?? null,
        consent_status: true, inquiry_status: "New Inquiry", fingerprint, ip_hash: ipHash, session_id: d.sessionId || null,
      })} returning id`;
      const rows = d.items.map(i => ({
        inquiry_id: inq.id, product_id: byCode[i.code].id, product_code: i.code, program_name: byCode[i.code].program_name,
        delivery_method: i.method, duration: i.duration || null, participant_count: i.participants || null, preferred_date: i.date || null,
        training_location: i.location || null, additional_requirements: i.notes || null, batch: i.batch, bundle_name: i.bundle || null,
      }));
      await tx`insert into inquiry_items ${tx(rows)}`;
    });

    const notified = await notify({
      event: "inquiry.created", inquiryNumber: number, createdAt: new Date().toISOString(), officer: ro?.full_name || null,
      customer: { name: d.name, company: d.company, position: d.position, whatsapp: d.whatsapp, email: d.email, industry: d.industry, city: d.city },
      items: d.items.map(i => ({ code: i.code, name: byCode[i.code].program_name, method: i.method, participants: i.participants })),
      challenges: d.challenges, outcomes: d.outcomes, preferredDate: d.preferredDate, location: d.location,
    });
    return json({ ok: true, inquiryNumber: number, officer: ro?.full_name || null, notified });
  } catch (e) { return handleError(e); }
};
export const config = { path: "/api/inquiry" };
