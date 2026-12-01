# Nexovate Transformation Hub

Integrated Transformation Product Catalogue 2027: katalog interaktif berisi 30 program (Inovasi, Human Capital, Digital), Smart Program Finder, Transformation Journey, Program Bundling, Inquiry Cart, inquiry via WhatsApp, dan Admin Portal untuk pengelolaan lead.

| Lapisan | Teknologi |
|---|---|
| Frontend | HTML/CSS/JS statis di `public/`, tanpa build step |
| Backend | Netlify Functions di `netlify/functions/` (Node 20) |
| Database | Supabase PostgreSQL di `supabase/` |
| Login admin | Supabase Auth (email + password) dengan allowlist `admin_users` |

```
public/              index.html, catalog.json, favicon.png  → dipublikasikan Netlify
netlify/functions/   config · catalog · inquiry · track · admin  (+ _lib.mjs)
supabase/            schema.sql (tabel + RLS) · seed.sql (30 produk, 12 paket, 6 tahap)
src/                 sumber frontend (style.css, app.js, shell.html) → scripts/build_frontend.py
scripts/             extract_catalog.py (docx → catalog.json) · build-seed.mjs · local-server.mjs
tests/               uji integrasi API terhadap PostgreSQL (PGlite)
```

---

## Coba dulu di komputer sendiri (tanpa akun apa pun)

```bash
npm install
npm run local        # → http://localhost:8888
```

Perintah ini memakai database PostgreSQL in-memory dan login admin tiruan:

- Akun demo admin: `admin@nexovate.local` / `demo12345`, lewat `http://localhost:8888/#admin`
- Data akan hilang saat server dimatikan.

Untuk menjalankan uji backend: `npm test`.

---

## Deploy ke produksi (± 30 menit)

### 1. Supabase: database dan login admin

1. Buat project di <https://supabase.com>. Pilih region **Southeast Asia (Singapore)**.
2. Buka **SQL Editor**, lalu jalankan isi `supabase/schema.sql`. Setelah itu jalankan `supabase/seed.sql`.
3. Buka **Authentication → Users → Add user**. Buat akun admin (email + password) dan centang **Auto Confirm**.
4. Daftarkan email tersebut sebagai admin lewat SQL Editor:
   ```sql
   insert into admin_users (email, role) values ('rafiq@nexovate.id', 'admin');
   -- role 'viewer' = hanya bisa melihat data, tidak bisa mengubah
   ```
5. Di **Authentication → Sign In / Providers**, matikan **Allow new users to sign up**. Dengan begitu hanya akun yang Anda buat yang bisa login.
6. Catat tiga nilai berikut:
   - **Project Settings → Database → Connection string → Transaction pooler (port 6543)**, untuk `DATABASE_URL`
   - **Project Settings → API → Project URL**, untuk `SUPABASE_URL`
   - **Project Settings → API → anon public key**, untuk `SUPABASE_ANON_KEY`

> Semua tabel memakai Row Level Security **tanpa policy publik**. Browser tidak pernah bisa membaca data lead secara langsung. Hanya Netlify Functions yang bisa membacanya, melalui koneksi server.

### 2. GitHub

```bash
git remote add origin https://github.com/<akun>/nexovate-hub.git
git push -u origin main
```

Repositori ini **tidak** berisi dokumen sumber `.docx` (file itu bersifat internal). Repositori juga tidak berisi rahasia apa pun.

### 3. Netlify

1. **Add new site → Import an existing project → GitHub**, lalu pilih repositori ini.
2. Pengaturan build sudah terbaca otomatis dari `netlify.toml`:
   - Publish directory: `public`
   - Functions directory: `netlify/functions`
3. Buka **Site configuration → Environment variables** dan isi variabel dari `.env.example`. Minimal empat ini:
   - `DATABASE_URL`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `IP_HASH_SALT`
4. Jalankan **Deploys → Trigger deploy**.
5. Uji hasilnya:
   - Buka `https://<situs>.netlify.app/api/config`. Respons harus berisi `"backend": true`.
   - Kirim satu inquiry percobaan.
   - Login di `/#admin` dan pastikan inquiry tersebut muncul.

### 4. Domain sendiri (opsional)

Buka **Netlify → Domain management → Add a domain**, misalnya `hub.nexovate.id`. Lalu tambahkan record CNAME di pengelola DNS `nexovate.id` sesuai petunjuk Netlify. HTTPS akan aktif otomatis.

---

## Notifikasi lead otomatis (opsional)

Isi `NOTIFY_WEBHOOK_URL` dengan webhook dari n8n, Make, atau Zapier. Setiap inquiry baru akan mengirim JSON berikut:

```json
{ "event": "inquiry.created", "inquiryNumber": "NXV-INQ-2027-XXXXXXXX", "officer": "Nur Rafiq Setiawan",
  "customer": { "name": "...", "company": "...", "whatsapp": "62812...", "email": "..." },
  "items": [{ "code": "IT-03", "name": "...", "method": "Offline", "participants": "25" }], ... }
```

Dari webhook itu Anda bisa meneruskan data ke Google Sheets, email, atau WhatsApp Business API. Header `x-nexovate-secret` berisi `NOTIFY_WEBHOOK_SECRET`, sehingga Anda bisa memverifikasi bahwa kiriman benar dari Hub.

Status integrasi ini: belum aktif sampai webhook dikonfigurasi dan diuji.

---

## Keamanan dan privasi yang sudah diterapkan

- **Validasi ganda.** Data dicek di browser dan dicek ulang di server. Hanya program berstatus *published* yang bisa diajukan.
- **Rate limit.** Maksimal 5 inquiry per IP per 10 menit. IP disimpan sebagai hash bergaram, bukan alamat aslinya.
- **Anti-duplikat.** Kiriman yang identik dalam 24 jam dianggap duplikat.
- **Anti-bot dan anti-CSRF.** Form punya honeypot, dan server menolak POST dari domain lain.
- **Analitik anonim.** Hanya mencatat jenis event, kode program, dan ID sesi acak. Tidak ada data kontak.
- **Akses admin.** Wajib token Supabase Auth dan email harus terdaftar di `admin_users`. Role `viewer` hanya bisa membaca.
- **Persetujuan.** Inquiry wajib menyertakan persetujuan (constraint di database). Status awal selalu *New Inquiry*, dan klik WhatsApp tidak mengubah status.
- **Header keamanan.** CSP, HSTS, dan pencegahan iframe (frame-ancestors) diatur di `netlify.toml`.

## Memperbarui katalog

```bash
pip install python-docx
python3 scripts/extract_catalog.py Inovasi.docx HumanCapital.docx Digital.docx   # → public/catalog.json
npm run seed:build                                                               # → supabase/seed.sql
```

Catatan:

- Seed bersifat *insert-if-missing*. Produk yang sudah ada di database tidak tertimpa.
- Perubahan per produk lebih aman dilakukan lewat **Admin Portal → Product Management**, baik edit langsung maupun import JSON.

## Mengubah tampilan

Edit file di `src/` (`style.css`, `app.js`, `shell.html`), lalu jalankan:

```bash
python3 scripts/build_frontend.py    # → public/index.html
```

Commit hasilnya, dan Netlify akan deploy otomatis.
