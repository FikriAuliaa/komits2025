# Website KOMITS 2025

Website Komunitas Orang Tua Mahasiswa ITS Angkatan 2025.
Next.js 16 (App Router) + Payload CMS 3 + PostgreSQL, dalam satu aplikasi. Panel admin di `/admin`.

- Panduan untuk pengurus (non-teknis): [docs/panduan-admin.md](docs/panduan-admin.md)
- Deploy otomatis ke VPS (GitHub Actions): [docs/deploy-vps.md](docs/deploy-vps.md)
- Brief dan mockup: [docs/komits-brief/](docs/komits-brief/)

## Isi

| Rute | Halaman |
|---|---|
| `/` | Beranda |
| `/tentang` | Tentang Kami |
| `/laporan` | Laporan Donasi |
| `/penerima` | Penerima Bantuan |
| `/usaha` | Usaha OTM |
| `/admin` | Panel admin (CMS) |
| `/og.png` | Gambar preview link (WhatsApp, Facebook, X) |

Alamat lama berbasis hash (`/#about`, `/#reports`, dst.) dialihkan otomatis oleh skrip kecil di root layout.

## Kebutuhan

- Node.js 24 (lihat `.nvmrc`; dengan nvm: `nvm use`)
- Docker (untuk PostgreSQL dan storage lokal, atau menjalankan semuanya)

## Pengembangan lokal

```bash
cp .env.example .env                 # isi PAYLOAD_SECRET: openssl rand -hex 32
docker compose up -d postgres storage storage-init
npm install
npm run migrate                      # buat tabel database
npm run seed                         # isi data awal dari brief
npm run import-legacy                # ambil PDF laporan & flyer dari komits2025.org
npm run dev                          # http://localhost:3000, admin di /admin
```

Saat pertama membuka `/admin`, buat akun admin pertama.

### Layanan lokal

| Layanan | Alamat | Keterangan |
|---|---|---|
| Website | http://localhost:3000 | |
| PostgreSQL | localhost:5432 | user / password / db: `komits` |
| Storage S3 (SeaweedFS) | http://localhost:8333 | bucket `komits`, kunci di `docker/seaweedfs-s3.json` |

### Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` / `npm start` | Build dan jalankan versi produksi |
| `npm run lint` / `npm run typecheck` | Pemeriksaan kode |
| `npm run migrate` | Jalankan migrasi database yang belum dijalankan |
| `npm run migrate:create -- nama` | Buat migrasi setelah mengubah collection/global |
| `npm run generate:types` | Perbarui `src/payload-types.ts` |
| `npm run seed` | Isi data awal (aman diulang; hanya mengisi yang kosong) |
| `npm run import-legacy` | Impor PDF laporan & flyer dari situs lama (aman diulang) |

### Mengubah skema (collection / global)

Skema database **hanya** berubah lewat migrasi (`push: false` di `payload.config.ts`):

```bash
npm run generate:types
npm run migrate:create -- tambah-field-x
npm run migrate
```

Commit file di `src/migrations/`. Di produksi, migrasi berjalan otomatis saat aplikasi start.

## Konfigurasi (`.env`)

Semua konfigurasi lewat environment variable. Daftar lengkap dan penjelasannya: [.env.example](.env.example).

| Variabel | Wajib | Keterangan |
|---|---|---|
| `NEXT_PUBLIC_SERVER_URL` | ya | Alamat publik, mis. `https://komits2025.org` |
| `PAYLOAD_SECRET` | ya | Kunci rahasia acak (≥ 32 karakter) |
| `DATABASE_URL` | ya | Koneksi PostgreSQL |
| `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_FORCE_PATH_STYLE` | ya untuk Vercel | Storage file (foto, flyer, PDF). Kosongkan `S3_BUCKET` untuk menyimpan di disk (hanya server sendiri) |
| `NEXT_PUBLIC_GA_ID` | tidak | ID Google Analytics 4 (`G-XXXXXXX`) |

## Menjalankan semuanya dengan Docker

```bash
cp .env.example .env                 # isi PAYLOAD_SECRET
docker compose up -d --build         # aplikasi + PostgreSQL + storage
npm install && npm run seed && npm run import-legacy   # sekali saja, dari laptop
```

`seed` dan `import-legacy` dijalankan dari laptop karena memakai `DATABASE_URL` dan `S3_ENDPOINT`
di `.env` yang mengarah ke `localhost` (port database dan storage dibuka oleh docker compose).

## Deploy ke Vercel (demo)

1. Buat database PostgreSQL (mis. Neon atau Supabase) dan bucket Cloudflare R2.
   Di R2, buat API token dengan izin baca/tulis bucket.
2. Import repo ini ke Vercel (framework: Next.js; build command bawaan).
3. Isi Environment Variables di Vercel:
   - `NEXT_PUBLIC_SERVER_URL` = alamat Vercel / domain
   - `PAYLOAD_SECRET` = kunci acak baru
   - `DATABASE_URL` = connection string Postgres (pakai yang *pooled* bila tersedia)
   - `S3_BUCKET`, `S3_ENDPOINT` (`https://<account-id>.r2.cloudflarestorage.com`), `S3_REGION=auto`,
     `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_FORCE_PATH_STYLE=false`
   - `NEXT_PUBLIC_GA_ID` (opsional)
4. Deploy. Migrasi database berjalan otomatis saat aplikasi pertama kali start.
5. Isi data awal dari laptop: salin nilai produksi ke `.env` sementara, lalu
   `npm run seed && npm run import-legacy`. Kembalikan `.env` lokal setelahnya.
6. Buka `/admin` dan buat akun admin pertama.

**Jangan** menyimpan upload di filesystem Vercel: `S3_BUCKET` wajib diisi di Vercel.
Aplikasi tidak memakai fitur khusus Vercel (Edge Config, KV, Cron, Blob), jadi bisa dipindah kapan saja.

## Deploy ke server sendiri (VPS / server KOMITS)

**Cara utama: deploy otomatis lewat GitHub Actions**, lihat [docs/deploy-vps.md](docs/deploy-vps.md)
(`.github/workflows/deploy.yml`, `docker-compose.prod.yml`, `deploy/`). Bagian di bawah ini adalah cara
manual (build di server) bila tidak memakai GitHub Actions.

Butuh server Linux dengan Docker. **Shared hosting PHP (cPanel tanpa Node.js) tidak bisa dipakai.**

1. Salin repo ke server, lalu buat `.env` dari `.env.example`:
   - `NEXT_PUBLIC_SERVER_URL=https://komits2025.org`
   - `PAYLOAD_SECRET` baru, `POSTGRES_PASSWORD` yang kuat (sesuaikan juga `DATABASE_URL`)
   - Storage: tetap pakai SeaweedFS bawaan compose (file tersimpan di volume `storagedata`),
     atau isi kredensial R2/S3. Bila memakai SeaweedFS, **ganti kunci** di `docker/seaweedfs-s3.json`
     dan di `.env`.
2. Jalankan: `docker compose up -d --build`
3. Pasang reverse proxy HTTPS (mis. Caddy atau Nginx) yang meneruskan domain ke `localhost:3000`.
   Contoh Caddyfile:
   ```
   komits2025.org {
     reverse_proxy localhost:3000
   }
   ```
4. Tutup port 5432 dan 8333 dari internet (firewall), atau hapus bagian `ports` untuk
   `postgres` dan `storage` di `docker-compose.yml` setelah seed selesai.
5. Isi data awal (sekali), lalu buat akun admin pertama di `/admin`.

### Cadangan (backup)

```bash
# Database
docker compose exec -T postgres pg_dump -U komits komits > backup-$(date +%F).sql
# File upload (bila memakai SeaweedFS bawaan)
docker run --rm -v komits2025_storagedata:/data -v "$PWD":/backup alpine tar czf /backup/storage-$(date +%F).tgz /data
```

### Memperbarui aplikasi

```bash
git pull
docker compose up -d --build         # migrasi baru berjalan otomatis
```

## Struktur folder

```
src/
  app/(frontend)/      halaman publik, layout (Header/Footer), og.png
  app/(payload)/       panel admin & API Payload (dibuat otomatis)
  app/global-not-found.tsx   halaman 404
  collections/         Laporan, Penerima, Usaha, Galeri, Pengurus, Media, Dokumen, Users
  globals/             Pengaturan Situs, Beranda, Tentang Kami, Ringkasan Dana
  access/              aturan role Admin / Editor
  components/          layout, widget (Kotak Donasi, tombol Salin), usaha (grid + lightbox),
                       beranda, illustrations (SVG dari mockup)
  lib/                 query data, format tanggal/rupiah/WhatsApp, SEO
  migrations/          migrasi database
scripts/               seed.ts, import-legacy.ts
docker/                konfigurasi storage lokal
deploy/                setup-vps.sh (persiapan VPS), seed-vps.sh (isi data awal ke VPS)
.github/workflows/     deploy.yml (CI/CD ke VPS)
```

## Catatan

- Font Source Sans 3 (SIL Open Font License) di-host sendiri di `src/app/fonts/`.
- Data yang belum diterima dari klien tampil sebagai placeholder: QRIS, foto utama, foto galeri,
  link Google Form (tombol tampil tetapi belum bisa diklik), biaya iklan (`Rp[...]`).
- Angka "dana tersalurkan" sengaja tidak ditampilkan sampai dikonfirmasi klien.
