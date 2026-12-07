# Deploy otomatis ke VPS (GitHub Actions)

Setiap `git push` ke branch `main`:

1. **Lint & typecheck**: kalau gagal, deploy dibatalkan.
2. **Build image Docker** di GitHub Actions, lalu push ke GitHub Container Registry
   (`ghcr.io/fikriauliaa/komits2025`, tag `latest` dan hash commit).
3. **Deploy**: GitHub Actions masuk ke VPS lewat SSH, menarik image baru, dan menjalankan ulang aplikasi.
   Migrasi database berjalan otomatis saat aplikasi start. Job gagal (merah) bila situs tidak merespons dalam 90 detik.

Server tidak perlu Node.js atau kode sumber; isinya hanya Docker dan folder `/opt/komits2025`:

```
/opt/komits2025/
  .env                     konfigurasi & kata sandi (dibuat setup-vps.sh, jangan dibagikan)
  seaweedfs-s3.json        kunci storage file (dibuat setup-vps.sh)
  docker-compose.prod.yml  disalin otomatis setiap deploy
  Caddyfile                disalin otomatis setiap deploy (dari deploy/Caddyfile)
```

Yang berjalan di VPS: Caddy (HTTPS, port 80/443, sertifikat Let's Encrypt otomatis), aplikasi, PostgreSQL dan storage SeaweedFS. Database dan storage
hanya bisa diakses dari dalam server, tidak dari internet.

---

## Persiapan (sekali saja)

Butuh VPS Ubuntu 22.04 atau lebih baru / Debian 12, minimal 1 GB RAM (2 GB disarankan), akses `root`, dan
**domain** dengan DNS **A record** yang mengarah ke IP VPS. Isinya hanya IP (mis. `103.139.193.170`), tanpa
`http://`, dan jenisnya **A**, bukan CNAME. Cek: `dig +short NAMA_DOMAIN A` harus menampilkan IP VPS.

HTTPS wajib: panel admin (Payload) tidak bisa login lewat HTTP biasa, karena browser hanya mengirim
header keamanan yang dibutuhkan Payload (`Sec-Fetch-Site`) di halaman HTTPS.

### 1. Buat kunci SSH khusus GitHub Actions (di laptop)

```bash
ssh-keygen -t ed25519 -f ~/.ssh/komits_deploy -N "" -C "github-actions-komits"
cat ~/.ssh/komits_deploy.pub     # kunci PUBLIK, untuk langkah 2
```

Kunci ini hanya untuk deploy. Jangan pakai kunci SSH pribadi Anda.

### 2. Siapkan VPS

Dari laptop, salin skrip ke VPS lalu jalankan sebagai root (ganti `IP_VPS` dan `NAMA_DOMAIN`):

```bash
scp deploy/setup-vps.sh root@IP_VPS:/root/
ssh root@IP_VPS "SITE_DOMAIN=NAMA_DOMAIN bash /root/setup-vps.sh '$(cat ~/.ssh/komits_deploy.pub)'"
```

Skrip ini memasang Docker, membuat user `deploy`, mengaktifkan firewall (hanya SSH, port 80 dan 443),
menambah swap bila RAM kecil, dan membuat `/opt/komits2025/.env` dengan kata sandi acak.
Aman dijalankan ulang: `.env` yang sudah ada tidak ditimpa.

Cek bahwa kunci deploy bisa masuk:

```bash
ssh -i ~/.ssh/komits_deploy deploy@IP_VPS "docker ps"
```

### 3. Isi secrets & variable di GitHub

Buka repo di GitHub → **Settings → Secrets and variables → Actions**.

Tab **Secrets** → *New repository secret*:

| Nama | Isi |
|---|---|
| `VPS_HOST` | IP VPS, mis. `203.0.113.10` |
| `VPS_USER` | `deploy` |
| `VPS_SSH_KEY` | isi file kunci **privat**: `cat ~/.ssh/komits_deploy` (seluruhnya, termasuk baris `-----BEGIN` dan `-----END`) |
| `VPS_PORT` | *(opsional)* port SSH bila bukan 22 |
| `VPS_KNOWN_HOSTS` | *(opsional, disarankan)* hasil `ssh-keyscan -H IP_VPS`. Bila kosong, sidik jari server diambil otomatis setiap deploy |

Tab **Variables** → *New repository variable*:

| Nama | Isi |
|---|---|
| `SERVER_URL` | alamat publik situs, mis. `https://komits2025.contoh.id` (tanpa `/` di akhir) |
| `GA_ID` | *(opsional)* ID Google Analytics 4, `G-XXXXXXX` |

`SERVER_URL` ditanam ke dalam build (tautan gambar preview WhatsApp/Facebook), jadi harus sama dengan
`NEXT_PUBLIC_SERVER_URL` di `/opt/komits2025/.env`.

### 4. Deploy pertama

Push ke `main`, atau buka tab **Actions → Deploy → Run workflow**.
Tunggu sampai ketiga job hijau, lalu buka `https://NAMA_DOMAIN`. Sertifikat HTTPS diambil otomatis pada
akses pertama (beberapa detik).

### 5. Isi data awal (dari laptop)

Sekali saja, setelah deploy pertama berhasil (tabel database sudah dibuat):

```bash
bash deploy/seed-vps.sh root@IP_VPS
```

Skrip ini membuka SSH tunnel ke database dan storage di VPS, lalu menjalankan `npm run seed` dan
`npm run import-legacy` dari laptop. `.env` lokal tidak diubah. Butuh `npm install` di laptop.

### 6. Buat akun admin

Buka `https://NAMA_DOMAIN/admin` dan buat akun pertama (otomatis menjadi Admin). Lakukan **segera** setelah
deploy pertama: sampai akun pertama dibuat, siapa pun yang membuka `/admin` bisa membuatnya.

---

## Sehari-hari

| Kebutuhan | Cara |
|---|---|
| Update situs | `git push` ke `main` |
| Deploy ulang tanpa perubahan kode | Actions → Deploy → Run workflow |
| Lihat log aplikasi | `ssh root@IP_VPS "cd /opt/komits2025 && docker compose -f docker-compose.prod.yml logs -f app"` |
| Ubah konfigurasi server | edit `/opt/komits2025/.env`, lalu `docker compose -f docker-compose.prod.yml up -d` di folder itu |
| Kembali ke versi sebelumnya | di VPS: `cd /opt/komits2025 && APP_IMAGE=ghcr.io/fikriauliaa/komits2025:<hash-commit> docker compose -f docker-compose.prod.yml up -d` (hash commit lihat di tab Actions). Bila image sudah terhapus, jalankan ulang workflow lama dari tab Actions → *Re-run all jobs* |

**Perhatian rollback:** bila versi baru menambah migrasi database, versi lama mungkin tidak cocok
dengan skema baru. Backup dulu sebelum update besar.

### Backup

```bash
# Di VPS, folder /opt/komits2025
docker compose -f docker-compose.prod.yml exec -T postgres pg_dump -U komits komits > backup-$(date +%F).sql
docker run --rm -v komits2025_storagedata:/data -v "$PWD":/backup alpine tar czf /backup/storage-$(date +%F).tgz /data
```

Simpan salinannya di luar VPS (mis. `scp` ke laptop).

---

## Mengganti domain

1. Buat DNS **A record** domain baru ke IP VPS.
2. Di `/opt/komits2025/.env`: ubah `SITE_DOMAIN` dan `NEXT_PUBLIC_SERVER_URL` (`https://domain-baru`).
3. Di GitHub: ubah variable `SERVER_URL` menjadi `https://domain-baru`.
4. Jalankan workflow Deploy (Actions → Deploy → Run workflow). Caddy mengambil sertifikat baru otomatis.

---

## Masalah umum

| Gejala | Penyebab / solusi |
|---|---|
| Job *Build* gagal: "Isi repository variable SERVER_URL" | Variable `SERVER_URL` belum diisi (langkah 3) |
| Job *Deploy* gagal: `Permission denied (publickey)` | `VPS_SSH_KEY` salah/terpotong, atau kunci publik belum ada di `/home/deploy/.ssh/authorized_keys` |
| Job *Deploy* gagal: `Host key verification failed` | IP VPS berubah atau server diinstal ulang: perbarui `VPS_KNOWN_HOSTS` |
| Job *Deploy* gagal: "tidak merespons setelah 90 detik" | Lihat log di output job. Biasanya `.env` di VPS salah (mis. kata sandi database diubah setelah database dibuat) |
| `/admin`: tekan Masuk tapi tidak terjadi apa-apa | Situs dibuka lewat `http://` atau IP. Buka lewat `https://NAMA_DOMAIN` (sama persis dengan `NEXT_PUBLIC_SERVER_URL`) |
| Browser: sertifikat tidak valid / situs tidak bisa dibuka | DNS belum benar (harus A record ke IP VPS) atau belum menyebar. Lihat log: `docker compose -f docker-compose.prod.yml logs caddy` |
