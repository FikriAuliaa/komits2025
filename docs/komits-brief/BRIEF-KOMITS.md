# Brief Proyek: Website KOMITS 2025

> Dokumen ini untuk agent coding. Baca seluruhnya sebelum mulai. Jika ada yang ambigu atau bertentangan, **tanya dulu**, jangan menebak. Bagian "Pertanyaan terbuka" di akhir belum diputuskan.

---

## 1. Konteks

- **Klien:** KOMITS 2025 (Komunitas Orang Tua Mahasiswa ITS angkatan 2025), didukung resmi IKOMA ITS. Lebih dari 1.025 anggota.
- **Pemohon:** Ria Asrin (Ketua I).
- **Tujuan website:**
  1. Pusat informasi: profil, transparansi dana, usaha anggota, penerima bantuan.
  2. Branding dan kredibilitas di civitas ITS dan masyarakat, agar penggalangan dana lebih mudah.
- **Situs lama:** https://komits2025.org (SPA dengan API JSON publik). Akan diganti total.
- **Model kerja:** dibangun sekali, lalu diserahkan. Admin di sisi klien kurang terbiasa dengan teknologi, jadi **kemudahan admin adalah prioritas utama**.
- **Deployment:** demo di Vercel atau server developer, lalu dimigrasi ke server milik KOMITS setelah disetujui. Jenis server tujuan belum diketahui (lihat Pertanyaan terbuka).

## 2. Ruang lingkup

### Termasuk
| Halaman | Isi |
|---|---|
| **Beranda** | Hero (judul, 2 tombol, foto utama), "Yang kami lakukan" (3 misi + ilustrasi), pita Donasi, Laporan terbaru + Penerima terbaru (berdampingan), Galeri kegiatan, Usaha OTM (thumbnail flyer), pita ajakan "Butuh bantuan?" ke Google Form, baris info lowongan via Instagram |
| **Tentang Kami** | Latar belakang, visi, misi, struktur pengurus (tabel), kontak resmi; sidebar navigasi "Di halaman ini" + kotak donasi |
| **Laporan Donasi** | Label "Update terakhir", tabel laporan per periode (pemasukan & pengeluaran PDF), filter tahun; sidebar ringkasan dana + kotak donasi |
| **Penerima Bantuan** | Tabel (no, nama, jenis bantuan, tanggal, keterangan) dengan catatan "ditampilkan dengan izin"; sidebar "Ajukan bantuan" (link Google Form) + kotak donasi |
| **Usaha OTM** (marketplace mini) | Grid flyer, filter kategori (dropdown), klik flyer untuk memperbesar (lightbox), tombol WhatsApp penjual, info pasang iklan berbayar bulanan |
| **Admin / CMS** | Lihat bagian 6 |

### Tidak termasuk (sudah diputuskan klien)
- **Halaman lowongan kerja**: dihapus. Lowongan diumumkan via Instagram. Cukup satu baris teks dengan link ke Instagram.
- **Form pengajuan bantuan di web**: tidak dibuat. Tombol mengarah ke **Google Form** (link dari klien). Verifikasi dan status dikelola tim verifikasi di luar website.
- **Payment gateway**: tidak ada. Donasi lewat QRIS atau transfer manual, lalu konfirmasi via WhatsApp.
- **Sistem toko/preorder kaos** (repo `ferdi7103/KOMITS-2025`, Firebase): proyek terpisah, jangan digabung kecuali diminta.

## 3. Stack yang disarankan

- **Next.js (App Router) + Payload CMS 3** dalam satu aplikasi (`/admin` untuk CMS).
- **Database:** PostgreSQL. Untuk demo: Neon/Supabase. Untuk produksi: Postgres di server klien.
- **Storage file** (PDF, flyer, foto): adapter **S3-compatible** (mis. Cloudflare R2). **Jangan** menyimpan upload di filesystem Vercel.
- **Portabilitas wajib:** sertakan `Dockerfile` + `docker-compose.yml` sejak awal; semua konfigurasi lewat `.env` (sediakan `.env.example`); jangan pakai fitur khusus Vercel (Edge Config, KV, Vercel Cron, Vercel Blob).
- **Analytics:** Google Analytics 4 (ID lewat env, `NEXT_PUBLIC_GA_ID`).
- **WhatsApp:** cukup link `https://wa.me/<nomor>` (requirement menyebut "WhatsApp API" untuk tombol kontak; link wa.me sudah memenuhi). Jangan pakai gateway WA berbayar.

Jika server klien ternyata shared hosting PHP (cPanel tanpa Node), **hentikan dan konfirmasi**: kemungkinan perlu beralih ke Laravel + Filament.

## 4. Desain

Referensi visual, urut dari yang paling utama:
1. **`screenshots/`**: gambar setiap halaman, desktop (1440 px) dan mobile (390 px), plus satu gambar lightbox flyer Usaha OTM. **Ini acuan tampilan utama**: buka dan cocokkan hasilmu dengan gambar ini.
2. **`KOMITS-mockup.pdf`**: semua screenshot di atas dalam satu PDF.
3. **`mockup-ref/`**: markup sumber mockup (`.dc.html`, format canvas desain, bukan kode produksi). Pakai untuk mengambil nilai pasti: warna, ukuran, jarak, teks, dan **kode SVG ilustrasi**. Logo: `mockup-ref/komits-logo.png`.

Catatan: menu hamburger mobile belum digambar di mockup (screenshot mobile menampilkan menu yang membungkus); implementasikan hamburger sesuai bagian Layout khusus.

### Arah gaya
**Situs instansi kampus** (seperti situs unit di ITS): konvensional, rapi, tanpa ornamen berlebihan. Klien berulang kali menolak desain yang terasa "AI slop". **Hindari:**
- gradien, glassmorphism, bayangan lembut di mana-mana, kartu dengan garis tepi kiri berwarna
- label kecil huruf kapital di atas judul (eyebrow), judul berpola "angka besar: punchline", emoji
- grid kartu ikon generik, statistik atau testimoni karangan, lorem ipsum
- font mono untuk "kesan data"

### Token
| Token | Nilai |
|---|---|
| Biru utama (navbar, judul, tombol sekunder) | `#003A79` |
| Biru tua (hover, menu aktif) | `#002B5C` |
| Kuning aksen (tombol Donasi, penanda menu aktif, bintang) | `#E6B120` |
| Merah figur logo (ilustrasi saja) | `#D65347` |
| Hijau figur logo (ilustrasi, tombol WhatsApp `#1E8C5A`) | `#24976A` |
| Latar biru muda (hero, strip judul halaman) | `#F2F7FC` |
| Isian biru pucat ilustrasi | `#E3EEF9` |
| Latar abu section | `#F7F8FA` / `#F3F5F8` |
| Garis | `#D9DEE5` / `#E5E7EB` |
| Teks utama / sekunder | `#1F2937` / `#4B5563`–`#5B6472` |
| Footer | `#1F2A37`, teks `#C8D0DA` |
| Font | **Source Sans 3** (400/600/700) |
| Radius | 3–6 px; tombol kotak sedikit membulat, bukan pill |
| Lebar kontainer | 1140 px, padding samping 24 px |

Pastikan kontras teks minimal 4.5:1. Merah dan hijau logo **tidak** untuk teks kecil.

### Komponen bersama
- **Header:** baris logo + nama ("KOMITS 2025 / Kepedulian OTM ITS"), lalu navbar biru `#003A79`: Beranda, Tentang Kami, Laporan Donasi, Penerima Bantuan, Usaha OTM; tombol **Donasi** kuning di kanan. Menu aktif: latar `#002B5C` + garis bawah kuning 3 px. (Bar utilitas tipis di atas header **sudah dihapus atas permintaan klien**, jangan ditambahkan lagi.)
- **Strip judul halaman dalam:** latar `#F2F7FC`, breadcrumb + H1 di kiri, ilustrasi kecil di kanan.
- **Kotak Donasi (widget sidebar):** judul bar biru; QRIS; "atau transfer ke BSI 7358189371 a.n. KOMITS2025" + tombol Salin (copy ke clipboard + feedback "Tersalin"); daftar konfirmasi WhatsApp.
- **Widget sidebar:** border 1 px, judul bar biru.
- **Footer:** 3 kolom (profil singkat + "Didukung resmi IKOMA ITS", tautan, kontak) + baris copyright "© 2025–2026 KOMITS 2025".

### Ilustrasi
Ilustrasi garis custom berbasis figur di logo (garis biru `#003A79`, ujung membulat, isian kuning/merah/hijau logo). Ambil SVG dari file mockup dan jadikan komponen React terpisah: amplop + koin Rp, laptop + topi wisuda, dua figur bergandengan + hati, celengan, kios beratap kuning, papan formulir, dokumen + grafik koin, laptop berhati, tiga figur bergandengan + bintang. Di hero hanya ada **bintang kecil** di pojok kiri bawah foto dan **kilau kecil** di pojok kanan atas (ilustrasi figur besar sudah dihapus atas permintaan klien). Semua ilustrasi dekoratif diberi `aria-hidden="true"`.

### Layout khusus
- **Hero Beranda:** latar `#F2F7FC`, tepi bawah bergelombang halus (SVG), teks di kiri, foto utama 4:3 di kanan.
- **Galeri kegiatan:** grid tidak seragam (1 foto besar 2×2, 1 foto tinggi 1×2, 2 foto kecil), caption di bawah foto; 2 kolom di HP; link "Lebih banyak di Instagram".
- **Mobile-first wajib:** semua halaman harus nyaman di lebar 360–390 px. Sidebar turun ke bawah konten, navbar jadi menu hamburger, tabel lebar di-scroll horizontal di dalam kotak, target sentuh ≥ 44 px.

### Copywriting
Singkat (klien minta tidak banyak kalimat). Sudut pandang: **kita** = seluruh komunitas, **kami** = pengurus, **Anda** = pembaca. Sopan tapi hangat. Tombol diseragamkan: "Donasi sekarang", "Ajukan bantuan", "Salin nomor rekening", "Isi Google Form", "Unduh PDF", "Hubungi via WhatsApp". Gunakan teks dari mockup apa adanya.

## 5. Konten dan data awal

Semua data di bawah ini asli. Buat **seed script** yang mengisinya ke CMS.

### Profil
- **Latar belakang:** Mahasiswa baru ITS 2025 berjumlah lebih dari 6.500 orang dari berbagai daerah. Orang tua mereka membentuk grup WhatsApp, dan dari kegiatan sosial di grup itu lahirlah KOMITS 2025, kini dengan lebih dari 1.025 anggota dan dukungan resmi IKOMA ITS.
- **Visi:** Membersamai mahasiswa ITS hingga meraih gelar sarjana, dengan dukungan penuh komunitas orang tua dan IKOMA.
- **Misi:** (1) Menyediakan bantuan finansial bagi mahasiswa yang membutuhkan. (2) Mendukung sarana dan prasarana belajar. (3) Membangun sinergi dengan IKOMA ITS untuk program berkelanjutan.

### Struktur pengurus
| Jabatan | Nama |
|---|---|
| Pengawas | Dr. Agus Widiarta, S.Sos, M.Si; Henrikus Andi Budiyanto, S.T., M.M. |
| Ketua Umum | Julita Paramitasari |
| Ketua I | Ria Asrin |
| Ketua II | Erna Rahmawati |
| Sekretaris | Pramuri Harumdhani; Mufidah Arliza Q |
| Bendahara | Dede Rosdiana; Meiria Susilawati |
| Bidang Sosial dan Operasional | Dian Yusnita P (koordinator); Erwin Bayu Aji; Nur Fauziah; Kunto Priyo Jatmiko |
| Bidang Humas, Teknologi Informasi dan Dana Usaha | Farah Dwinita (koordinator); Nasrul Nasihati; Ajeng Sekar Tanjung Sari; Jamilah Zahroh; Ferdinandus Ary Prabowo |

(Pembina belum diisi; jangan tampilkan baris kosong.)

### Kontak resmi
- WhatsApp: 0823-3612-1525 → `https://wa.me/6282336121525`
- Email: info@komits2025.org
- Instagram: @komits2025ig → `https://instagram.com/komits2025ig`

### Donasi
- QRIS KOMITS 2025 (gambar dari klien, **belum diterima**)
- Rekening: **BSI 7358189371 a.n. KOMITS2025**
- Konfirmasi transfer via WhatsApp: Rosdiana `+62 821-4156-2029`, Meiria `+62 878-7215-5641`

### Ringkasan dana
- Dana terkumpul: Rp4.307.500, update terakhir 7 April 2026.
- Situs lama mencatat "dana tersalurkan Rp0" padahal ada 1 penerima (laptop pinjaman). **Jangan tampilkan angka "tersalurkan"** sampai klien mengonfirmasi.

### Laporan (dua PDF lama, pemasukan & pengeluaran dalam satu file)
| Periode | Tanggal unggah | File di situs lama |
|---|---|---|
| Januari–Maret 2026 | 2026-04-07 | `https://komits2025.org/documents/1775559203348-LAPORAN KEUANGAN KOMITS JAN-MAR 2026.pdf` |
| Januari 2026 | 2026-01-05 | `https://komits2025.org/documents/1767604129500-Laporan Keuangan KOMITS.xlsx - 202601.pdf` |

Unduh dan unggah ulang ke storage baru saat migrasi (jangan hotlink ke situs lama).

### Penerima bantuan
| Nama | Jenis | Tanggal | Keterangan |
|---|---|---|---|
| Novi | Laptop | 2025-11-01 | Pinjaman sampai beasiswa cair |

### Usaha OTM
| Nama | Kategori | Deskripsi | Catatan | WhatsApp |
|---|---|---|---|---|
| Juragan Laundry | Jasa | Laundry | Surabaya: Bumi Marina Emas Selatan E-23; Jl Dharmahusada I no 25; Jl Jambangan Kebon Agung no 25A | 6281330726543 |
| Dapur Yumei | Makanan | Dendeng basah, rendang, ayam bakar | Dikirim dari Bogor, Rabu–Jumat | 6287872155641 |
| Amaraya | Fashion | Busana muslim | shopee.co.id/by.amaraya | 628122043389 |
| Mila Craft | Rumah tangga | Sprei | Dikirim dari Jombang | 6281230040227 |
| Warteg Putra Bahari | Makanan | Warteg | Jl Glagahsari, Umbulharjo, Yogyakarta (utara Alfamart Glagahsari) | — (tidak ada; sembunyikan tombol WA) |

Flyer ada di situs lama di path `/images/<nama-file>` (mis. `1767587853294-juraganlaundry.png`, `1767579026572-yumei-logo.jpeg`, `1767579031584-yumei-menu.jpeg`, `1767582811362-amaraya-logo.jpeg`, `1767587750666-milacraft.jpg`, `1768797508100-putrabahari.png`; Warteg juga punya video `/images/putrabahari.mp4`). Ambil daftar lengkapnya dari API.

### API situs lama (untuk script migrasi)
`GET https://komits2025.org/api/{about|donation-summary|donation-reports|marketplace|jobs|beneficiaries}` → JSON. Tulis script `scripts/import-legacy.ts` yang membaca endpoint ini, mengunduh file, lalu mengisi CMS. Abaikan `jobs`.

### Belum ada (tampilkan placeholder yang jelas, jangan mengarang)
Foto hero, foto galeri kegiatan, gambar QRIS, link Google Form, biaya iklan bulanan Usaha OTM.

## 6. CMS / Admin

Prinsip: **admin gaptek**. Label dan petunjuk dalam Bahasa Indonesia, field sesedikit mungkin, setiap field diberi deskripsi singkat, tidak ada istilah teknis.

### Collections
- **Laporan**: periode (teks, mis. "Maret 2026"), tahun (angka, untuk filter), tanggal unggah, file pemasukan (PDF), file pengeluaran (PDF), file gabungan (PDF, opsional untuk laporan lama).
- **Penerima Bantuan**: nama (atau inisial), jenis bantuan (pilihan: Dana, Laptop, Sarana belajar, Lainnya), tanggal, keterangan (opsional), **izin publikasi** (checkbox; hanya yang dicentang tampil di publik).
- **Usaha OTM**: nama usaha, kategori (pilihan), deskripsi singkat, catatan/lokasi, nomor WhatsApp (format 62…, validasi), flyer (1 atau lebih gambar), aktif (toggle), tayang sampai (tanggal, opsional; lewat tanggal otomatis tidak tampil).
- **Galeri Kegiatan**: foto, caption, tanggal, urutan.
- **Pengurus**: jabatan, nama-nama, urutan.

### Globals
- **Pengaturan Situs**: kontak (WA, email, Instagram), rekening (bank, nomor, atas nama), gambar QRIS, nomor konfirmasi donasi (array nama + nomor), link Google Form, teks biaya iklan.
- **Beranda**: judul hero, subjudul, foto utama.
- **Tentang Kami**: latar belakang, visi, misi (array).
- **Ringkasan Dana**: dana terkumpul (angka), tanggal update terakhir. (Input manual oleh bendahara untuk saat ini; lihat Pertanyaan terbuka.)

### Akses
- Role **Admin** (semua) dan **Editor** (konten saja, tanpa manajemen user).
- Halaman publik tidak butuh login.

### Dokumen serah terima
Buat `docs/panduan-admin.md`: cara login, menambah laporan, menambah penerima, menambah/menonaktifkan usaha, mengganti foto galeri, mengubah rekening. Bahasa sangat sederhana, langkah bernomor.

## 7. Non-fungsional

- **SEO & preview WhatsApp:** `title`, `meta description`, Open Graph + Twitter card (gambar OG berlogo) di setiap halaman. Komunitas ini hidup di grup WhatsApp, jadi preview link wajib bagus.
- **Redirect URL lama:** `/#about` → `/tentang`, `/#donate` → `/#donasi` di beranda atau `/laporan`, `/#reports` → `/laporan`, `/#market` → `/usaha`, `/#beneficiaries` → `/penerima`, `/#jobs` → `/`. Karena hash tidak sampai ke server, lakukan di client (script kecil di root layout).
- **Performa:** `next/image` untuk semua gambar, flyer di-lazy-load, target Lighthouse mobile ≥ 90 untuk Performance dan Accessibility.
- **Aksesibilitas:** elemen interaktif asli (`button`, `a`), label form, lightbox bisa ditutup dengan Esc dan fokus terkunci di dalamnya, `aria-current` di menu aktif.
- **Rute publik:** `/`, `/tentang`, `/laporan`, `/penerima`, `/usaha`.
- **Halaman 404** sederhana dengan link kembali ke beranda.

## 8. Kriteria selesai (dari requirement klien)

1. Website berfungsi dan responsif (cek di 360 px, 768 px, 1280 px).
2. Admin mudah mengelola semua konten (uji: orang non-teknis bisa menambah laporan dan usaha hanya dengan `panduan-admin.md`).
3. Tombol kontak (WhatsApp, email, Instagram, konfirmasi donasi) bekerja.
4. Laporan donasi tampil jelas, mudah dibaca, dan PDF bisa diunduh.
5. UI/UX sesuai mockup, tanpa elemen "AI slop" di bagian 4.
6. `docker compose up` menjalankan aplikasi + Postgres secara lokal; README menjelaskan deploy ke Vercel dan ke server sendiri.

## 9. Urutan kerja yang disarankan

1. Scaffold Next.js + Payload, Docker, `.env.example`, koneksi Postgres dan storage S3.
2. Collections dan globals CMS (bagian 6) + seed data (bagian 5).
3. Komponen bersama (Header, Footer, Kotak Donasi, ilustrasi) sesuai token desain.
4. Halaman satu per satu: Beranda → Laporan → Penerima → Usaha OTM → Tentang Kami.
5. Lightbox flyer, tombol salin, filter, redirect hash, SEO/OG, GA4.
6. Script import dari situs lama.
7. Uji mobile, aksesibilitas, Lighthouse; tulis `panduan-admin.md` dan README.

## 10. Pertanyaan terbuka (konfirmasi ke developer sebelum diputuskan)

1. **Server tujuan** KOMITS: VPS, shared hosting/cPanel, atau Google Cloud? Menentukan apakah stack di atas tetap dipakai.
2. **Ringkasan dana**: tetap input manual satu angka oleh bendahara, atau dihitung dari transaksi masuk/keluar yang diinput di admin? (Klien bertanya "apakah ini manual?", belum dijawab final.)
3. **Angka "dana tersalurkan"**: ditampilkan atau tidak, dan bagaimana menilai bantuan barang (laptop).
4. **Biaya iklan Usaha OTM** per bulan dan apakah status pembayaran perlu dicatat di admin.
5. Gambar **QRIS**, **foto hero**, **foto galeri**, dan **link Google Form** dari klien.
6. Domain: tetap `komits2025.org`? Siapa yang memegang akun DNS?
