// POST /api/admin — Admin Portal. Wajib: Bearer token Supabase Auth + email terdaftar di admin_users.
// Role "viewer" hanya boleh membaca (action "me" dan "data").
import { db, json, fail, readJson, clean, sameOrigin, requireAdmin, handleError, STATUSES, CODE_RE } from "./_lib.mjs";
import { loadProducts } from "./catalog.mjs";

const PILLARS = ["innovation", "human-capital", "digital"];
const METHODS = ["Online", "Offline", "Online / Offline"];
const DURATIONS = ["2 Hari Offline", "3 Hari Online", "2 Hari Offline / 3 Hari Online", "TBC"];
const STAGES = ["Discover & Diagnose","Align & Strategize","Build Capability","Apply & Experiment","Execute & Transform","Measure & Sustain"];
const strArr = (a, n = 40, m = 300) => (Array.isArray(a) ? a : []).slice(0, n).map(x => clean(x, m)).filter(Boolean);

async function saveProduct(sql, p) {
  const code = clean(p.code, 8).toUpperCase();
  if (!CODE_RE.test(code)) throw Object.assign(new Error("Kode produk tidak valid: " + code), { status: 400 });
  if (!PILLARS.includes(p.pillar)) throw Object.assign(new Error(code + ": pilar tidak valid"), { status: 400 });
  if (clean(p.name, 200).length < 3) throw Object.assign(new Error(code + ": nama program wajib diisi"), { status: 400 });
  const method = METHODS.includes(p.method) ? p.method : "Online / Offline";
  const duration = DURATIONS.includes(p.duration) ? p.duration : "TBC";
  const status = ["draft", "published", "archived"].includes(p.status) ? p.status : "draft";
  const stageId = STAGES.indexOf(p.stage) + 1 || null;
  const row = {
    product_code: code, program_name: clean(p.name, 200), slug: code.toLowerCase(), pillar_id: p.pillar,
    description: clean(p.description, 4000, true), business_pain_points: clean(p.painPoints, 2000, true), transformation_stage_id: stageId,
    target_participants: strArr(p.targets), program_level: clean(p.level, 60), documented_method: method, duration_options: duration,
    learning_approach: strArr(p.approach), participant_outputs: clean(p.outputPeserta, 2000, true), organizational_outputs: clean(p.outputLembaga, 2000, true),
    expected_outcomes: clean(p.expectedOutcome, 2000, true), success_indicators: p.indicators || {}, delivery_architecture: Array.isArray(p.agenda) ? p.agenda : [],
    tags: { needs: strArr(p.needs, 20, 40), tgroups: strArr(p.tgroups, 20, 40), ind: strArr(p.ind, 20, 40) },
    related_codes: strArr(p.bundleWith, 10, 8).map(x => x.toUpperCase()).filter(x => CODE_RE.test(x)), publication_status: status,
  };
  await sql.begin(async tx => {
    const [{ id }] = await tx`insert into products ${tx(row)} on conflict (product_code) do update set ${tx(row, Object.keys(row).filter(k => k !== "product_code"))} returning id`;
    if (Array.isArray(p.modules)) {
      await tx`delete from learning_modules where product_id = ${id}`;
      const mods = strArr(p.modules, 30, 500).map((t, i) => ({ product_id: id, module_number: i + 1, module_title: t }));
      if (mods.length) await tx`insert into learning_modules ${tx(mods)}`;
    }
    if (Array.isArray(p.journey) && p.journey.length) {
      await tx`delete from learning_journeys where product_id = ${id}`;
      const js = p.journey.slice(0, 12).map((j, i) => ({
        product_id: id, stage_order: i + 1, stage_name: clean(j.stage, 200) || `Tahap ${i + 1}`, learning_objective: clean(j.objective, 1000, true),
        key_activities: clean(j.activities, 2000, true), tools_frameworks: clean(j.tools, 1000, true), learning_method: clean(j.method, 300),
        deliverables: clean(j.deliverables, 1000, true), evaluation_method: clean(j.evaluation, 1000, true), optional_service: !!j.optional, note: clean(j.note, 200) }));
      await tx`insert into learning_journeys ${tx(js)}`;
    }
  });
  return code;
}

function inquiryOut(r, items) {
  return {
    inquiryNumber: r.inquiry_number, createdAt: r.created_at,
    customer: { name: r.customer_name, company: r.company_name, position: r.position, email: r.email, whatsapp: r.whatsapp, industry: r.industry, city: r.city },
    items: items.map(i => ({ code: i.product_code, name: i.program_name, method: i.delivery_method, duration: i.duration, participants: i.participant_count, date: i.preferred_date, location: i.training_location, notes: i.additional_requirements, batch: i.batch, bundle: i.bundle_name })),
    delivery: r.delivery_preference, participants: r.participant_count, preferredDate: r.preferred_date, location: r.training_location, level: r.target_level,
    challenges: r.organizational_challenges, outcomes: r.expected_outcomes, additional: r.additional_requirements, flags: r.flags, consent: r.consent_status,
  };
}

export default async (req) => {
  if (req.method !== "POST") return fail(405, "Method not allowed");
  if (!sameOrigin(req)) return fail(403, "Origin tidak diizinkan");
  try {
    const admin = await requireAdmin(req);
    const b = await readJson(req, 1024 * 1024);
    const sql = db();
    const write = admin.role === "admin";
    const needWrite = () => { if (!write) throw Object.assign(new Error("Akun ini hanya memiliki akses baca"), { status: 403 }); };
    switch (b.action) {
      case "me": return json({ ok: true, email: admin.email, role: admin.role });
      case "data": {
        const from = /^\d{4}-\d{2}-\d{2}$/.test(b.from || "") ? b.from : "2000-01-01";
        const to = /^\d{4}-\d{2}-\d{2}$/.test(b.to || "") ? b.to : "2999-12-31";
        const inq = await sql`select i.*, o.full_name officer from inquiries i left join relationship_officers o on o.id = i.relationship_officer_id
          where i.created_at >= ${from}::date and i.created_at < (${to}::date + 1) order by i.created_at desc limit 2000`;
        const items = inq.length ? await sql`select * from inquiry_items where inquiry_id in ${sql(inq.map(r => r.id))} order by id` : [];
        const events = await sql`select event_type, product_code, created_at, anonymous_session_id from analytics_events
          where created_at >= ${from}::date and created_at < (${to}::date + 1) order by created_at desc limit 20000`;
        const officers = (await sql`select full_name from relationship_officers where active_status order by id`).map(r => r.full_name);
        const products = await loadProducts(sql, { includeDrafts: true });
        const settings = Object.fromEntries((await sql`select key, value from app_settings`).map(r => [r.key, r.value]));
        const leads = {};
        inq.forEach(r => { leads[r.inquiry_number] = { status: r.inquiry_status, officer: r.officer || "", note: r.internal_note || "", updatedAt: r.updated_at }; });
        return json({ ok: true, role: admin.role, officers, featured: settings.featured || [], products, leads,
          inquiries: inq.map(r => inquiryOut(r, items.filter(i => i.inquiry_id === r.id))),
          events: events.map(e => ({ type: e.event_type, code: e.product_code || "", t: e.created_at, sid: e.anonymous_session_id || "" })) });
      }
      case "lead": {
        needWrite();
        const n = clean(b.inquiryNumber, 40);
        const patch = {};
        if (b.status !== undefined) { if (!STATUSES.includes(b.status)) return fail(400, "Status tidak valid"); patch.inquiry_status = b.status; }
        if (b.note !== undefined) patch.internal_note = clean(b.note, 4000, true);
        if (b.officer !== undefined) {
          const [o] = await sql`select id from relationship_officers where full_name = ${clean(b.officer, 120)} and active_status`;
          if (!o) return fail(400, "Relationship Officer tidak ditemukan"); patch.relationship_officer_id = o.id;
        }
        if (!Object.keys(patch).length) return fail(400, "Tidak ada perubahan");
        const r = await sql`update inquiries set ${sql(patch)} where inquiry_number = ${n} returning inquiry_number`;
        if (!r.length) return fail(404, "Inquiry tidak ditemukan");
        return json({ ok: true });
      }
      case "officer-add": {
        needWrite();
        const name = clean(b.name, 120); if (name.length < 3) return fail(400, "Nama terlalu pendek");
        await sql`insert into relationship_officers (full_name, position) values (${name}, 'Relationship Officer — Nexovate') on conflict (full_name) do update set active_status = true`;
        return json({ ok: true });
      }
      case "product-save": { needWrite(); const code = await saveProduct(sql, b.product || {}); return json({ ok: true, code }); }
      case "product-status": {
        needWrite();
        if (!["draft", "published", "archived"].includes(b.status)) return fail(400, "Status tidak valid");
        const r = await sql`update products set publication_status = ${b.status} where product_code = ${clean(b.code, 8).toUpperCase()} returning id`;
        if (!r.length) return fail(404, "Produk tidak ditemukan");
        return json({ ok: true });
      }
      case "featured": {
        needWrite();
        const codes = strArr(b.codes, 30, 8).map(x => x.toUpperCase()).filter(x => CODE_RE.test(x));
        await sql.begin(async tx => {
          await tx`insert into app_settings (key, value) values ('featured', ${tx.json(codes)}) on conflict (key) do update set value = excluded.value`;
          await tx`update products set featured = (product_code = any(${codes}))`;
        });
        return json({ ok: true, featured: codes });
      }
      case "import": {
        needWrite();
        const list = Array.isArray(b.products) ? b.products.slice(0, 200) : [];
        if (!list.length) return fail(400, "Daftar produk kosong");
        const done = []; for (const p of list) done.push(await saveProduct(sql, { status: "draft", ...p }));
        return json({ ok: true, imported: done.length });
      }
      default: return fail(400, "Action tidak dikenal");
    }
  } catch (e) { return handleError(e); }
};
export const config = { path: "/api/admin" };
