# Laporan perbaikan audit antislop 001

Tanggal: 7 Desember 2026
Nomor yang disetujui: semua (1-10). Audit asal: `audit-001-2026-12-07.md`.

Diuji dengan build produksi lokal (`next build` + `server.js`) di Chrome headless: 360 px sentuh, 768 px sentuh, 360 px dan 1280 px mouse. Lint, typecheck, dan shellcheck lulus.

## Hasil per nomor

| No | Perbaikan | Bukti |
|---|---|---|
| 1 | Tanpa gambar QRIS, kalimat menjadi "Transfer ke ..." dan kotak bertulisan "QRIS segera tersedia" (Beranda dan widget sidebar). Begitu QRIS diunggah di admin, kembali "Scan QRIS, atau transfer ke". | Beranda: "Transfer ke BSI 7358189371 a.n. KOMITS2025 ... QRIS segera tersedia". Sidebar Laporan: "QRIS segera tersedia". |
| 2 | Selama link kosong, yang tampil label "Formulir segera dibuka" bergaris putus-putus, tanpa latar dan tanpa efek hover, bukan tombol. Komponen menerima warna aktif dan nonaktif terpisah. | Beranda dan Penerima: `SPAN "Formulir segera dibuka"`, kursor `not-allowed`, latar tetap transparan saat hover. Kontras teks 8,38:1 (latar biru) dan 5,98:1 (latar putih). |
| 3 | Fokus keyboard: garis biru 2 px menempel di elemen, lalu garis kuning 3 px di luarnya. Terlihat di latar putih (biru 11,16:1) dan latar biru (kuning 5,67:1). | Tab ke tautan di Laporan: `outline: solid #E6B120 3px`, `box-shadow: #003A79 0 0 0 2px`. |
| 4 | `error.tsx` (gangguan di halaman, header dan footer tetap tampil), `global-error.tsx` (layout ikut gagal, mis. database mati), `loading.tsx` ("Memuat halaman…"). | Database lokal dimatikan, buka /laporan: status 500, judul "Halaman gagal dimuat · KOMITS 2025", tombol "Coba lagi" dan "Kembali ke Beranda". Database dinyalakan, klik "Coba lagi": halaman Laporan Donasi tampil. `loading.tsx` dicek lewat kode, tidak teramati di browser (halaman lokal terlalu cepat). |
| 5 | Utilitas `target-sentuh`: area sentuh tak terlihat setinggi 44 px pada tautan teks kecil (Unduh PDF, "Lihat semua ›", "Lebih banyak di Instagram ›", breadcrumb, kontak Tentang). Baris tabel kontak di Tentang ditinggikan di layar sentuh agar area sentuhnya tidak bertumpuk. Tampilan tidak berubah. | Uji titik sentuh ±21 px dari tengah tiap tautan di 360 px: Beranda, Laporan, Tentang, Usaha semua ≥ 44 px. |
| 6 | Varian Tailwind `desktop:` = lebar ≥ 768 px **dan** pointer presisi (mouse). Ukuran kecil dari mockup hanya berlaku di sana; tablet sentuh tetap 44 px. | 768 px sentuh: semua kontrol ≥ 44 px. 1280 px mouse: ukuran mockup (Donasi 40, Salin 36, footer 24), sesuai desain. |
| 7 | Aturan dasar `cursor: pointer` untuk semua kontrol aktif dan `not-allowed` untuk yang nonaktif, di `globals.css`. Tombol Menu mendapat efek hover dan tekan. | Tombol Menu: `cursor: pointer`, hover mouse berubah ke biru tua `rgb(0, 43, 92)`. Tap pertama membuka menu (`aria-expanded=true`), tap kedua menutup. |
| 8 | "FOTO UTAMA: kegiatan KOMITS 2025" dan "FLYER: {nama}". | Beranda: tidak ada em dash di teks halaman. Tidak ada em dash tersisa di `src/`. |
| 9 | Komentar pemisah menjadi satu baris biasa (`// Laporan`, `# Firewall`). | `scripts/import-legacy.ts` (4), `deploy/setup-vps.sh` (5). Hanya komentar yang berubah. |
| 10 | Komentar `/** Hanya role Admin. */` di atas `isAdmin` dihapus. | `src/access/index.ts`. |

## Klik-per-elemen (R-35)

- Tombol Menu (360 px): buka, tutup, kursor tangan, hover.
- Salin nomor rekening (Laporan): berubah menjadi "Tersalin".
- Flyer Usaha OTM: lightbox terbuka; Esc menutup.
- "Coba lagi" di halaman gagal: memuat ulang halaman setelah database kembali.
- "Formulir segera dibuka": bukan tautan, tidak bisa diklik, jelas tertulis.
- Error console dan error halaman: tidak ada selama pengujian.

## Delivery Gate (laporan terbatas: hanya aturan yang tersentuh perbaikan)

- R-02 PASS: tidak ada em dash di teks situs.
- R-03 PASS: target sentuh ≥ 44 px di 360 px dan 768 px sentuh; overflow horizontal 0 (dicek di audit, tata letak tidak berubah).
- R-25 PASS: teks baru diukur: "Formulir segera dibuka" 8,38:1 dan 5,98:1; teks halaman gagal memakai pasangan yang sudah lulus (teks-3 di putih, putih di biru).
- R-26 PASS: tidak ada kontrol mati; Google Form nonaktif tampil sebagai label dengan teks yang jelas.
- R-27 PASS: kosong (sudah ada), loading (`loading.tsx`), error (`error.tsx`, `global-error.tsx`, teruji).
- R-32 PASS: fokus terlihat di latar putih dan biru.
- R-35 PASS: build produksi dijalankan dan diklik per elemen (daftar di atas).
- R-38 PASS: placeholder QRIS jujur ("QRIS segera tersedia"); halaman gagal tidak memuat data karangan.
- R-39 PASS: kursor tangan lewat aturan dasar, hover dan tekan pada tombol Menu, nonaktif `not-allowed`.
- antislop-code PASS: hanya komentar yang diubah di no. 9 dan 10, kode tidak tersentuh.

Blok lain (Purpose-Gate, Liveliness, Quality Locks): tidak tersentuh oleh perbaikan ini.
