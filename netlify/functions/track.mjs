// POST /api/track — peristiwa analitik anonim (tanpa data kontak). Dipanggil via fetch/sendBeacon.
import { db, json, fail, readJson, clean, sameOrigin, handleError, EVENT_TYPES } from "./_lib.mjs";

export default async (req) => {
  if (req.method !== "POST") return fail(405, "Method not allowed");
  if (!sameOrigin(req)) return fail(403, "Origin tidak diizinkan");
  try {
    const b = await readJson(req, 16 * 1024);
    const sid = clean(b.sid, 40);
    const evs = (Array.isArray(b.events) ? b.events : []).slice(0, 40)
      .map(e => ({ type: clean(e.type, 12), code: clean(e.code, 120).toUpperCase() }))
      .filter(e => EVENT_TYPES.includes(e.type) && /^[A-Z0-9,\- ]*$/.test(e.code));
    if (!evs.length) return json({ ok: true, stored: 0 });
    const sql = db();
    const single = [...new Set(evs.map(e => e.code).filter(c => /^[A-Z]{2}-\d{2,3}$/.test(c)))];
    const ids = single.length ? Object.fromEntries((await sql`select id, product_code from products where product_code in ${sql(single)}`).map(r => [r.product_code, r.id])) : {};
    await sql`insert into analytics_events ${sql(evs.map(e => ({ event_type: e.type, product_id: ids[e.code] || null, product_code: e.code || null, anonymous_session_id: sid || null })))}`;
    return json({ ok: true, stored: evs.length });
  } catch (e) { return handleError(e); }
};
export const config = { path: "/api/track" };
