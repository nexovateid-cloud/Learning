// Integration test: Netlify Functions vs PostgreSQL (PGlite) — jalankan: npm test
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const root = new URL("../", import.meta.url);
let server, pg;
const PORT = 55432;
before(async () => {
  pg = new PGlite();
  await pg.exec(readFileSync(new URL("supabase/schema.sql", root), "utf8"));
  await pg.exec(readFileSync(new URL("supabase/seed.sql", root), "utf8"));
  await pg.exec(`insert into admin_users (email, role) values ('admin@nexovate.id','admin'), ('viewer@nexovate.id','viewer')`);
  server = new PGLiteSocketServer({ db: pg, port: PORT, host: "127.0.0.1" });
  await server.start();
  Object.assign(process.env, {
    DATABASE_URL: `postgres://postgres:postgres@127.0.0.1:${PORT}/postgres`, DATABASE_SSL: "disable",
    SUPABASE_URL: "https://test.supabase.co", SUPABASE_ANON_KEY: "anon", INQUIRY_RATE_LIMIT: "3",
  });
  // Tiruan Supabase Auth: token "tok-admin" / "tok-viewer"
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opt = {}) => {
    if (String(url).startsWith("https://test.supabase.co/auth/v1/user")) {
      const t = (opt.headers?.authorization || "").slice(7);
      const email = t === "tok-admin" ? "admin@nexovate.id" : t === "tok-viewer" ? "viewer@nexovate.id" : t === "tok-other" ? "x@gmail.com" : null;
      return email ? new Response(JSON.stringify({ email })) : new Response("{}", { status: 401 });
    }
    return realFetch(url, opt);
  };
});
after(async () => { const { db } = await import("../netlify/functions/_lib.mjs"); await db().end({ timeout: 1 }); await server.stop(); await pg.close(); });

const call = async (mod, body, { method = "POST", headers = {}, ip = "1.1.1.1" } = {}) => {
  const fn = (await import(`../netlify/functions/${mod}.mjs`)).default;
  const req = new Request("https://hub.nexovate.id/api/" + mod, { method, headers: { "content-type": "application/json", origin: "https://hub.nexovate.id", ...headers }, body: method === "POST" ? JSON.stringify(body) : undefined });
  const res = await fn(req, { ip });
  return { status: res.status, body: await res.json() };
};
const goodInquiry = (over = {}) => ({
  customer: { name: "Budi Santoso", company: "PT Contoh Jaya", whatsapp: "0812 3456 7890", position: "HR Manager", email: "budi@contoh.co.id" },
  items: [{ code: "IT-03", method: "Offline", duration: "2 Hari Offline", participants: "25", batch: 1 }, { code: "DT-06", method: "Offline", duration: "Dikonfirmasi saat konsultasi (format Offline)" }],
  challenges: "Adopsi AI belum merata\nPerlu budaya inovasi", consent: true, sessionId: "S1", ...over,
});

test("catalog: 30 produk published dari database", async () => {
  const r = await call("catalog", null, { method: "GET" });
  assert.equal(r.status, 200);
  assert.equal(r.body.products.filter(p => p.status === "published").length, 30);
  const it01 = r.body.products.find(p => p.code === "IT-01");
  assert.equal(it01.modules.length, 6); assert.equal(it01.journey.length, 6); assert.equal(it01.stage, "Discover & Diagnose");
  assert.deepEqual(r.body.featured, ["IT-03","IT-07","HC-03","HC-08","DT-01","DT-06"]);
});

test("inquiry: validasi menolak data kosong & tanpa consent", async () => {
  const r = await call("inquiry", { customer: { name: "B" }, items: [], consent: false });
  assert.equal(r.status, 400);
  assert.ok(r.body.fields.name && r.body.fields.company && r.body.fields.whatsapp && r.body.fields.consent && r.body.fields.items);
});

test("inquiry: tersimpan, nomor unik, RO default, item tersimpan", async () => {
  const r = await call("inquiry", goodInquiry());
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.match(r.body.inquiryNumber, /^NXV-INQ-2027-[A-Z0-9]{8}$/);
  assert.equal(r.body.officer, "Nur Rafiq Setiawan");
  const row = (await pg.query(`select whatsapp, inquiry_status, consent_status from inquiries where inquiry_number=$1`, [r.body.inquiryNumber])).rows[0];
  assert.deepEqual(row, { whatsapp: "6281234567890", inquiry_status: "New Inquiry", consent_status: true });
  assert.equal((await pg.query(`select count(*)::int n from inquiry_items`)).rows[0].n, 2);
});

test("inquiry: kiriman identik dalam 24 jam dianggap duplikat", async () => {
  const r = await call("inquiry", goodInquiry());
  assert.equal(r.body.duplicate, true);
  assert.equal((await pg.query(`select count(*)::int n from inquiries`)).rows[0].n, 1);
});

test("inquiry: program tidak dikenal ditolak; draft tidak bisa dipesan", async () => {
  await pg.exec(`update products set publication_status='draft' where product_code='HC-09'`);
  const r = await call("inquiry", goodInquiry({ items: [{ code: "HC-09", method: "Online" }] }), { ip: "2.2.2.2" });
  assert.equal(r.status, 400); assert.match(r.body.error, /HC-09/);
  const cat = await call("catalog", null, { method: "GET" });
  const hc09 = cat.body.products.find(p => p.code === "HC-09");
  assert.deepEqual(Object.keys(hc09).sort(), ["code","featured","status"]); // isi draft tidak bocor
  await pg.exec(`update products set publication_status='published' where product_code='HC-09'`);
});

test("inquiry: rate limit per IP", async () => {
  let last;
  for (let i = 0; i < 4; i++) last = await call("inquiry", goodInquiry({ customer: { name: "Rate " + i, company: "PT Rate " + i, whatsapp: "08129999000" + i } }), { ip: "9.9.9.9" });
  assert.equal(last.status, 429);
});

test("inquiry: origin asing & honeypot", async () => {
  const r = await call("inquiry", goodInquiry(), { headers: { origin: "https://evil.example" } });
  assert.equal(r.status, 403);
  const h = await call("inquiry", goodInquiry({ website: "spam" }), { ip: "3.3.3.3" });
  assert.equal(h.body.ignored, true);
});

test("track: hanya tipe yang diizinkan, tanpa data kontak", async () => {
  const r = await call("track", { sid: "S1", events: [{ type: "view", code: "IT-01" }, { type: "hack", code: "x" }, { type: "finder", code: "DT-04,DT-06" }] });
  assert.equal(r.body.stored, 2);
  const rows = (await pg.query(`select event_type, product_code, product_id is not null has_id from analytics_events order by id`)).rows;
  assert.deepEqual(rows, [{ event_type: "view", product_code: "IT-01", has_id: true }, { event_type: "finder", product_code: "DT-04,DT-06", has_id: false }]);
});

test("admin: tanpa token 401, bukan admin 403", async () => {
  assert.equal((await call("admin", { action: "me" })).status, 401);
  assert.equal((await call("admin", { action: "me" }, { headers: { authorization: "Bearer tok-other" } })).status, 403);
});

test("admin: data, ubah status, catatan, RO, featured, produk", async () => {
  const H = { headers: { authorization: "Bearer tok-admin" } };
  const d = await call("admin", { action: "data" }, H);
  assert.equal(d.status, 200);
  const num = d.body.inquiries.find(i => i.customer.company === "PT Contoh Jaya").inquiryNumber;
  assert.equal(d.body.leads[num].status, "New Inquiry");
  assert.equal(d.body.events.length, 2);
  assert.equal((await call("admin", { action: "lead", inquiryNumber: num, status: "Contacted", note: "Sudah ditelepon" }, H)).status, 200);
  assert.equal((await call("admin", { action: "lead", inquiryNumber: num, status: "Paid" }, H)).status, 400);
  assert.equal((await call("admin", { action: "officer-add", name: "Siti Rahma" }, H)).status, 200);
  assert.equal((await call("admin", { action: "lead", inquiryNumber: num, officer: "Siti Rahma" }, H)).status, 200);
  assert.equal((await call("admin", { action: "featured", codes: ["IT-01", "bad"] }, H)).body.featured.length, 1);
  const p = { ...d.body.products.find(x => x.code === "IT-02"), code: "IT-11", status: "draft", name: "Program Uji" };
  assert.equal((await call("admin", { action: "product-save", product: p }, H)).status, 200);
  assert.equal((await call("admin", { action: "product-status", code: "IT-11", status: "published" }, H)).status, 200);
  const cat = await call("catalog", null, { method: "GET" });
  const it11 = cat.body.products.find(x => x.code === "IT-11");
  assert.equal(it11.name, "Program Uji"); assert.equal(it11.modules.length, 6); assert.equal(it11.journey.length, 6);
  const d2 = await call("admin", { action: "data" }, H);
  assert.deepEqual({ s: d2.body.leads[num].status, o: d2.body.leads[num].officer, n: d2.body.leads[num].note }, { s: "Contacted", o: "Siti Rahma", n: "Sudah ditelepon" });
});

test("admin: viewer hanya bisa membaca", async () => {
  const H = { headers: { authorization: "Bearer tok-viewer" } };
  assert.equal((await call("admin", { action: "data" }, H)).status, 200);
  assert.equal((await call("admin", { action: "featured", codes: [] }, H)).status, 403);
});
