# Backup, pemantauan, dan pindah server

Database dan semua file unggahan (foto, flyer, PDF) dibackup setiap malam pukul 02.30 WIB dan sebelum setiap deploy.
Backup disimpan terenkripsi dengan [restic](https://restic.net). Skrip yang sama dipakai untuk memulihkan data dan untuk pindah ke server baru.

| Skrip (di VPS: `/opt/komits2025/bin/`) | Fungsi |
|---|---|
| `pasang-operasional.sh` | Dijalankan sekali sebagai root: folder backup, kata sandi, cron, backup pertama |
| `backup.sh` | Backup database + file ke restic. Retensi 7 harian, 4 mingguan, 6 bulanan |
| `daftar-backup.sh` | Daftar snapshot + cek keutuhan repositori |
| `pulihkan.sh` | Mengganti database + file di server dengan isi backup |
| `cek-server.sh` | Tiap 15 menit: disk ≥ 75%, RAM tersedia < 300 MB, swap > 500 MB, kontainer mati |

Skrip disalin otomatis ke VPS oleh workflow Deploy. `tarik-backup.sh` dijalankan dari laptop.

## 1. Pemasangan (sekali)

Setelah workflow Deploy berjalan minimal sekali dengan versi yang memuat skrip ini:

```bash
ssh root@IP_VPS
sudo bash /opt/komits2025/bin/pasang-operasional.sh
```

Di akhir, skrip menampilkan **kata sandi backup**. Simpan di password manager. Tanpa kata sandi itu backup tidak bisa dibuka.
Kata sandinya juga tersimpan di `/opt/komits2025/operasional.env`, tapi salinan itu ikut hilang bila server hilang.

Mulai saat itu, setiap deploy membuat backup dulu. Bila backup gagal, deploy dibatalkan.

## 2. Salinan di luar server

Backup default tersimpan di VPS yang sama (`/var/backups/komits2025/restic`), jadi belum aman bila VPS hilang. Pilih salah satu:

**A. Tarik ke laptop (tanpa akun tambahan).** Jalankan seminggu sekali:

```bash
bash deploy/tarik-backup.sh root@IP_VPS
```

**B. Cloudflare R2 (otomatis, gratis sampai 10 GB).** Buat bucket `komits2025-backup` dan API token R2 (Object Read & Write),
lalu isi di `/opt/komits2025/operasional.env`:

```bash
RESTIC_REPOSITORY=s3:https://<account-id>.r2.cloudflarestorage.com/komits2025-backup
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_DEFAULT_REGION=auto
```

Jalankan `sudo -u deploy /opt/komits2025/bin/backup.sh` sekali untuk memastikan. Repositori R2 baru mulai dari nol;
backup lama di VPS tetap ada di `/var/backups/komits2025/restic`.

## 3. Pemantauan

| Apa | Cara | Isi di |
|---|---|---|
| Situs mati | [UptimeRobot](https://uptimerobot.com): monitor HTTP ke beranda tiap 5 menit | akun UptimeRobot |
| Backup malam tidak jalan | [Healthchecks.io](https://healthchecks.io): check harian, grace 2 jam | `HEALTHCHECK_URL` di `operasional.env` |
| Disk/RAM/kontainer, backup gagal | Bot Telegram (buat lewat @BotFather) | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` di `operasional.env` |

Tanpa Telegram, hasil pemeriksaan tetap tercatat di `/var/backups/komits2025/cek-server.log`.

## 4. Memeriksa dan memulihkan

```bash
sudo -u deploy /opt/komits2025/bin/daftar-backup.sh          # daftar snapshot + cek keutuhan
sudo -u deploy /opt/komits2025/bin/pulihkan.sh               # pulihkan yang terbaru
sudo -u deploy /opt/komits2025/bin/pulihkan.sh 1a2b3c4d      # pulihkan snapshot tertentu
```

`pulihkan.sh` meminta Anda mengetik `PULIHKAN`, menghentikan aplikasi sebentar, mengganti database, menyalin file, lalu menyalakan aplikasi lagi.

**Uji pemulihan tiap 3 bulan.** Cara termudah adalah langkah 5 di bawah memakai VPS sementara, atau Docker di laptop. Periksa jumlah penerima, laporan, dan foto, lalu buka beberapa PDF.

## 5. Pindah ke server baru

Perkiraan waktu henti: 10 sampai 20 menit, selama langkah 5.4 sampai 5.6. Lakukan saat sepi, jangan di hari pengumuman.

### 5.1 Siapkan server baru (situs lama tetap jalan)

1. Di server baru, sebagai root, jalankan `deploy/setup-vps.sh` seperti di [deploy-vps.md](deploy-vps.md), langkah 2.
2. Ganti `/opt/komits2025/.env` dan `/opt/komits2025/seaweedfs-s3.json` di server baru dengan salinan dari server lama, supaya kata sandi dan `PAYLOAD_SECRET` sama:
   ```bash
   scp root@IP_LAMA:/opt/komits2025/{.env,seaweedfs-s3.json,operasional.env} /tmp/
   scp /tmp/{.env,seaweedfs-s3.json,operasional.env} root@IP_BARU:/opt/komits2025/
   ssh root@IP_BARU "chown deploy:deploy /opt/komits2025/{.env,seaweedfs-s3.json,operasional.env} && chmod 600 /opt/komits2025/{.env,seaweedfs-s3.json,operasional.env}"
   rm /tmp/{.env,seaweedfs-s3.json,operasional.env}
   ```
3. Pasang Caddy bersama dari repo `FikriAuliaa/server-proxy` di `/opt/proxy` (lihat README repo itu).
4. Arahkan deploy ke server baru: di GitHub, ubah secret `VPS_HOST` dan `VPS_KNOWN_HOSTS` (`ssh-keyscan -H IP_BARU`). Jalankan Actions → Deploy → Run workflow.
   Situs di server baru kosong; itu normal.

### 5.2 Pindahkan data

1. **Server lama:** hentikan aplikasi agar tidak ada editan baru, lalu backup terakhir:
   ```bash
   cd /opt/komits2025
   sudo -u deploy docker compose -f docker-compose.prod.yml stop app
   sudo -u deploy bin/backup.sh migrasi
   ```
2. **Salin repositori backup ke server baru.** Lewati bila memakai R2 (server baru membaca repositori yang sama):
   ```bash
   bash deploy/tarik-backup.sh root@IP_LAMA
   ssh root@IP_BARU "install -d -o deploy -g deploy /var/backups/komits2025"
   rsync -az ~/Backup/komits2025-restic/ root@IP_BARU:/var/backups/komits2025/restic/
   ssh root@IP_BARU "chown -R deploy:deploy /var/backups/komits2025"
   ```
3. **Server baru:** pulihkan, lalu pasang backup otomatis (kata sandi lama dipakai karena `operasional.env` sudah disalin):
   ```bash
   sudo -u deploy /opt/komits2025/bin/pulihkan.sh
   sudo bash /opt/komits2025/bin/pasang-operasional.sh
   ```

### 5.3 Pindahkan domain

1. Ubah DNS A record domain ke IP server baru. Caddy mengambil sertifikat HTTPS otomatis setelah DNS menyebar.
2. Periksa: beranda, `/laporan` (buka satu PDF), `/penerima`, foto galeri, dan login `/admin`.
3. Biarkan server lama mati (jangan dihapus) selama seminggu sebagai cadangan, lalu hentikan langganannya.

## Catatan teknis

- Halaman publik memakai ISR: disimpan sebagai cache, dibuat ulang tiap 5 menit, dan dibuang otomatis setiap admin menyimpan perubahan (`src/lib/revalidasi.ts`).
  Perubahan langsung ke database (skrip `seed-vps.sh`, pemulihan) baru tampil paling lambat 5 menit kemudian.
- Image dibangun di CI tanpa database. Halaman hasil build dibuang (`scripts/buang-halaman-build.mjs`) sehingga versi asli dibuat saat pertama dibuka; workflow Deploy langsung membuka semua halaman agar cache terisi.
- Hasil resize `next/image` disimpan di volume `imagecache`, jadi tidak hilang saat deploy.
- Foto dan PDF dikirim dengan `Cache-Control: public, max-age=3600` (`src/lib/cache-berkas.ts`).
- Log Docker tiap kontainer dibatasi 3 × 10 MB (`docker-compose.prod.yml`).
