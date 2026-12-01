// GET /api/catalog — katalog dari database (status publikasi, editan admin, featured).
// Frontend memakai public/catalog.json sebagai dasar dan menimpanya dengan data ini.
import { db, json, handleError } from "./_lib.mjs";

export async function loadProducts(sql, { includeDrafts = false } = {}) {
  const rows = await sql`
    select p.*, s.stage_name from products p left join transformation_stages s on s.id = p.transformation_stage_id
    order by p.product_code`;
  const ids = rows.map(r => r.id);
  const mods = ids.length ? await sql`select product_id, module_number, module_title from learning_modules where product_id in ${sql(ids)} order by module_number` : [];
  const jrn = ids.length ? await sql`select * from learning_journeys where product_id in ${sql(ids)} order by stage_order` : [];
  return rows.map(r => {
    const base = { code: r.product_code, status: r.publication_status, featured: r.featured };
    if (r.publication_status !== "published" && !includeDrafts) return base; // jangan bocorkan isi draft
    const tags = r.tags || {};
    return {
      ...base, slug: r.slug, pillar: r.pillar_id, name: r.program_name, description: r.description || "",
      painPoints: r.business_pain_points || "", stage: r.stage_name || "", targets: r.target_participants || [],
      level: r.program_level || "", method: r.documented_method || "Online / Offline", duration: r.duration_options || "TBC",
      approach: r.learning_approach || [], outputPeserta: r.participant_outputs || "", outputLembaga: r.organizational_outputs || "",
      expectedOutcome: r.expected_outcomes || "", indicators: r.success_indicators || {}, agenda: r.delivery_architecture || [],
      needs: tags.needs || [], tgroups: tags.tgroups || [], ind: tags.ind || [], bundleWith: r.related_codes || [],
      modules: mods.filter(m => m.product_id === r.id).map(m => m.module_title),
      journey: jrn.filter(j => j.product_id === r.id).map(j => ({
        stage: j.stage_name, note: j.note || "", optional: j.optional_service, objective: j.learning_objective || "",
        activities: j.key_activities || "", tools: j.tools_frameworks || "", method: j.learning_method || "",
        deliverables: j.deliverables || "", evaluation: j.evaluation_method || "" })),
    };
  });
}

export default async () => {
  try {
    const sql = db();
    const products = await loadProducts(sql);
    const settings = Object.fromEntries((await sql`select key, value from app_settings`).map(r => [r.key, r.value]));
    return json({ ok: true, products, featured: settings.featured || null }, 200, { "cache-control": "public, max-age=60" });
  } catch (e) { return handleError(e); }
};
export const config = { path: "/api/catalog" };
