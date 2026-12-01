// Jalankan seluruh aplikasi secara lokal TANPA akun cloud: database PostgreSQL in-memory (PGlite),
// Netlify Functions asli, dan Supabase Auth tiruan. Data hilang saat server dimatikan.
//   npm run local   → http://localhost:8888   (admin demo: admin@nexovate.local / demo12345)
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const PORT = +(process.env.PORT || 8888), DBPORT = 55433;
const root = new URL("../", import.meta.url).pathname;
const pg = new PGlite();
await pg.exec(readFileSync(join(root, "supabase/schema.sql"), "utf8"));
await pg.exec(readFileSync(join(root, "supabase/seed.sql"), "utf8"));
await pg.exec(`insert into admin_users (email, role) values ('admin@nexovate.local','admin') on conflict do nothing`);
const sock = new PGLiteSocketServer({ db: pg, port: DBPORT, host: "127.0.0.1" }); await sock.start();
Object.assign(process.env, {
  DATABASE_URL: `postgres://postgres:postgres@127.0.0.1:${DBPORT}/postgres`, DATABASE_SSL: "disable",
  SUPABASE_URL: `http://localhost:${PORT}/__mock`, SUPABASE_ANON_KEY: "local-anon-key", INQUIRY_RATE_LIMIT: "20",
});
const routes = {};
for (const f of ["config", "catalog", "inquiry", "track", "admin"]) routes["/api/" + f] = (await import(join(root, "netlify/functions", f + ".mjs"))).default;
const TYPES = { ".html": "text/html; charset=utf-8", ".json": "application/json", ".png": "image/png", ".js": "text/javascript" };
const DEMO = { email: "admin@nexovate.local", password: "demo12345", token: "local-demo-token" };

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const chunks = []; for await (const c of req) chunks.push(c); const body = Buffer.concat(chunks);
  if (url.pathname === "/__mock/auth/v1/token") {
    const b = JSON.parse(body.toString() || "{}");
    const ok = b.email === DEMO.email && b.password === DEMO.password;
    res.writeHead(ok ? 200 : 400, { "content-type": "application/json" });
    return res.end(JSON.stringify(ok ? { access_token: DEMO.token, token_type: "bearer", expires_in: 3600 } : { error: "invalid_grant" }));
  }
  if (url.pathname === "/__mock/auth/v1/user") {
    const ok = req.headers.authorization === "Bearer " + DEMO.token;
    res.writeHead(ok ? 200 : 401, { "content-type": "application/json" }); return res.end(JSON.stringify(ok ? { email: DEMO.email } : {}));
  }
  if (routes[url.pathname]) {
    const r = await routes[url.pathname](new Request(url, { method: req.method, headers: req.headers, body: ["GET", "HEAD"].includes(req.method) ? undefined : body }), { ip: req.socket.remoteAddress });
    res.writeHead(r.status, Object.fromEntries(r.headers)); return res.end(Buffer.from(await r.arrayBuffer()));
  }
  const file = join(root, "public", normalize(url.pathname === "/" ? "/index.html" : url.pathname).replace(/^(\.\.[/\\])+/, ""));
  if (!file.startsWith(join(root, "public")) || !existsSync(file)) { res.writeHead(404); return res.end("Not found"); }
  res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }); res.end(readFileSync(file));
}).listen(PORT, () => console.log(`Nexovate Hub lokal: http://localhost:${PORT}  (admin: ${DEMO.email} / ${DEMO.password})`));
