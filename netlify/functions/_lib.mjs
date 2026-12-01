// Shared helpers for Nexovate Hub Netlify Functions.
import postgres from "postgres";
import { createHash, randomInt } from "node:crypto";

export const env = (k, d = "") => (globalThis.Netlify?.env?.get?.(k)) ?? process.env[k] ?? d;

let _sql;
/** Satu koneksi per instance function. Pakai Supabase "Transaction pooler" (port 6543) → prepare:false. */
export function db() {
  if (_sql) return _sql;
  const url = env("DATABASE_URL");
  if (!url) throw Object.assign(new Error("DATABASE_URL belum dikonfigurasi"), { status: 503 });
  _sql = postgres(url, {
    prepare: false, max: 1, idle_timeout: 20, connect_timeout: 10,
    ssl: env("DATABASE_SSL") === "disable" ? false : "require",
  });
  return _sql;
}
export const setDb = s => { _sql = s; }; // untuk pengujian

export function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers },
  });
}
export const fail = (status, error, extra = {}) => json({ ok: false, error, ...extra }, status);

/** Body JSON dengan batas ukuran (juga menerima text/plain dari sendBeacon). */
export async function readJson(req, maxBytes = 64 * 1024) {
  const text = await req.text();
  if (text.length > maxBytes) throw Object.assign(new Error("Payload terlalu besar"), { status: 413 });
  try { return JSON.parse(text || "{}"); } catch { throw Object.assign(new Error("JSON tidak valid"), { status: 400 }); }
}

/** Teks bersih: hapus karakter kontrol (kecuali baris baru bila multiline), potong panjang. */
export function clean(v, max = 500, multiline = false) {
  let s = String(v ?? "");
  s = multiline ? s.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ") : s.replace(/[\u0000-\u001f\u007f]/g, " ");
  return s.trim().slice(0, max);
}

export const sha256 = s => createHash("sha256").update(s).digest("hex");

export function clientIpHash(req, context) {
  const ip = context?.ip || req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return sha256(env("IP_HASH_SALT", "nexovate-hub") + "|" + ip).slice(0, 32);
}

/** Tolak POST lintas-domain (lapisan tambahan anti-CSRF / spam dari situs lain). */
export function sameOrigin(req) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const allowed = env("ALLOWED_ORIGINS").split(",").map(s => s.trim()).filter(Boolean);
  try {
    const o = new URL(origin).host, h = new URL(req.url).host;
    return o === h || allowed.some(a => { try { return new URL(a).host === o; } catch { return a === o; } });
  } catch { return false; }
}

const ALPH = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const inquiryNumber = () => "NXV-INQ-2027-" + Array.from({ length: 8 }, () => ALPH[randomInt(ALPH.length)]).join("");

export const STATUSES = ["New Inquiry","Contacted","Needs Assessment","Proposal Preparation","Proposal Sent","Negotiation","Confirmed","Closed / Lost"];
export const EVENT_TYPES = ["view","save","compare","cart","finder","submit","wa"];
export const CODE_RE = /^[A-Z]{2}-\d{2,3}$/;

/** Verifikasi token Supabase Auth, lalu cek email di tabel admin_users. */
export async function requireAdmin(req) {
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) throw Object.assign(new Error("Login diperlukan"), { status: 401 });
  const url = env("SUPABASE_URL"), anon = env("SUPABASE_ANON_KEY");
  if (!url || !anon) throw Object.assign(new Error("Supabase Auth belum dikonfigurasi"), { status: 503 });
  const r = await fetch(url.replace(/\/$/, "") + "/auth/v1/user", { headers: { apikey: anon, authorization: "Bearer " + token } });
  if (!r.ok) throw Object.assign(new Error("Sesi tidak valid atau kedaluwarsa"), { status: 401 });
  const u = await r.json();
  const email = String(u.email || "").toLowerCase();
  const [row] = await db()`select email, role from admin_users where email = ${email}`;
  if (!row) throw Object.assign(new Error("Akun ini tidak memiliki akses admin"), { status: 403 });
  return row;
}

export function handleError(e) {
  const status = e.status || 500;
  if (status >= 500) console.error(e);
  return fail(status, status >= 500 && !e.status ? "Terjadi kesalahan server" : e.message);
}
