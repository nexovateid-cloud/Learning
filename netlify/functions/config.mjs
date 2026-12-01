// GET /api/config — konfigurasi publik untuk frontend (anon key Supabase memang aman dibuka).
import { json, env } from "./_lib.mjs";
export default async () => json({
  ok: true,
  backend: !!env("DATABASE_URL"),
  supabaseUrl: env("SUPABASE_URL") || null,
  supabaseAnonKey: env("SUPABASE_ANON_KEY") || null,
  whatsapp: env("WHATSAPP_NUMBER", "6282211369088"),
}, 200, { "cache-control": "public, max-age=300" });
export const config = { path: "/api/config" };
