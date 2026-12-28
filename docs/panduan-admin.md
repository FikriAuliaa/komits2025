# Panduan Admin Website KOMITS 2025

Panduan ini untuk pengurus yang mengisi website. Tidak perlu keahlian teknis.
Semua perubahan langsung tampil di website setelah Anda menekan tombol **Simpan**.

---

## 1. Masuk ke panel admin

1. Buka alamat website, lalu tambahkan `/admin` di belakangnya.
   Contoh: `https://komits2025.org/admin`
2. Isi **Email** dan **Kata sandi** Anda.
3. Tekan **Masuk**.

> **Pertama kali dipakai?** Saat belum ada akun sama sekali, halaman ini meminta Anda membuat akun.
> Akun pertama otomatis menjadi **Admin**.

**Lupa kata sandi?** Minta pengurus lain yang berperan Admin untuk menggantinya
(lihat bagian 9, langkah 5).

### Halaman depan admin

Setelah masuk, halaman depan menampilkan:

- **Pekerjaan rutin**: tombol pintas untuk tugas yang paling sering, misalnya menambah laporan atau mengubah dana terkumpul.
- **Belum diisi**: daftar data penting yang masih kosong (QRIS, link Google Form, biaya iklan, foto utama, foto galeri). Klik untuk langsung mengisinya.
- **Lihat website**: membuka website di tab baru.

Saat membuka satu data, tombol kotak dengan panah di sebelah kiri **Simpan** membuka halaman website yang menampilkan data itu.

Pengurus berperan **Editor** tidak melihat menu **Gambar**, **Dokumen PDF**, dan **Pengguna**.
File tetap diunggah langsung dari formulir laporan, usaha, dan galeri.

---

## 2. Menambah laporan donasi

Siapkan dulu file PDF laporan (pemasukan dan pengeluaran).

1. Di menu kiri, pilih **Laporan Donasi**.
2. Tekan tombol **Buat Baru** (kanan atas).
3. Isi **Periode**, contoh: `April 2026`.
4. Periksa **Tahun** dan **Tanggal unggah** (sudah terisi otomatis).
5. Di **File pemasukan (PDF)**, tekan **Buat Baru**, pilih file PDF pemasukan dari komputer, lalu tekan **Simpan** di jendela kecil yang muncul.
6. Lakukan hal yang sama di **File pengeluaran (PDF)**.
7. Tekan **Simpan** (kanan atas).

Kalau pemasukan dan pengeluaran ada dalam **satu file**, kosongkan langkah 5–6 dan
unggah file itu di **File gabungan**.

**Jangan lupa** perbarui angka dana terkumpul (bagian 3).

---

## 3. Mengubah angka dana terkumpul

1. Di menu kiri, pilih **Ringkasan Dana**.
2. Isi **Dana terkumpul** dengan angka saja, tanpa titik. Contoh: `4307500`.
3. Pilih **Tanggal update terakhir**.
4. Tekan **Simpan**.

Angka ini tampil di Beranda dan halaman Laporan Donasi.

---

## 4. Menambah penerima bantuan

1. Di menu kiri, pilih **Penerima Bantuan**.
2. Tekan **Buat Baru**.
3. Isi **Sebutan** tanpa identitas, contoh: `Mahasiswa 10`. **Jangan** tulis nama asli, NIM, jurusan, atau asal daerah.
4. Isi **Fakultas** (contoh: `FTSPK`) dan **No. urut** (angka kecil tampil di atas).
5. Pilih **Status verifikasi**: Lolos, Mundur, atau Tidak lolos.
6. Isi **Jenis bantuan**, satu bantuan per baris (tekan Enter untuk baris baru). Kosongkan jika Mundur atau Tidak lolos.
7. Isi **Keterangan** bila perlu, satu poin per baris.
8. Pastikan **Tampilkan di website** tercentang, lalu tekan **Simpan**.

Untuk menyembunyikan satu data tanpa menghapusnya, hilangkan centang **Tampilkan di website**.

**Memilih kolom yang tampil** (Fakultas, Status, Jenis bantuan, Keterangan): buka **Pengaturan Situs**, bagian
**Kolom yang tampil di daftar Penerima Bantuan**, hilangkan centang kolom yang ingin disembunyikan, lalu **Simpan**.

---

## 4b. Menambah merchandise

Siapkan foto produk, sebaiknya persegi (JPG atau PNG).

1. Di menu kiri, pilih **Merchandise**, lalu tekan **Buat Baru**.
2. Isi **Nama produk** dan **Harga (Rp)**. Harga diisi angka saja, contoh: `85000`.
3. Isi **Deskripsi**, satu poin per baris: bahan, ukuran, atau cara perawatan.
4. Di **Foto utama**, tekan **Buat Baru**, pilih foto, lalu **Simpan** di jendela kecil. Foto tambahan (maksimal 5) masuk ke **Foto lain**.
5. Jika produk punya ukuran atau warna, isi **Nama pilihan** (contoh: `Ukuran`), lalu tambahkan setiap pilihan di **Daftar pilihan** (S, M, L, XL). Pembeli wajib memilih salah satu.
6. **Stok** boleh dikosongkan. Isi `0` jika barang habis; produk tetap tampil dengan tanda **Stok habis** dan tidak bisa dibeli.
7. Isi **Urutan** (angka kecil tampil lebih dulu), lalu tekan **Simpan**. Hapus centang **Tampil di website** untuk menyembunyikan produk tanpa menghapusnya.

Pembeli memilih produk, ukuran, dan jumlah, lalu mengisi data di halaman **Keranjang**. Pembayarannya lewat transfer bank (tanpa QRIS) ke **Rekening pembayaran merchandise** di **Pengaturan Situs**. Jika kosong, ke rekening donasi.
Tombol **Kirim pesanan lewat WhatsApp** membuka pesan berisi kode pesanan, daftar barang, total, dan data pembeli. Pembeli melampirkan bukti transfer di chat tersebut.
Pesan masuk ke **Nomor WhatsApp pemesanan merchandise** di **Pengaturan Situs**. Jika kosong, ke nomor WhatsApp kontak resmi. Ongkos kirim dikonfirmasi panitia lewat chat.

Produk bertanda **[Contoh]** hanya untuk uji tampilan. Hapus sebelum toko dibuka: buka produknya, tekan titik tiga di kanan atas, lalu **Hapus**.

---

## 4c. Pesanan merchandise dan laporan Google Sheet

Setiap kali pembeli menekan **Kirim pesanan lewat WhatsApp**, pesanannya tercatat di menu **Pesanan Merchandise**: kode, data pembeli, barang, dan total. Harga dihitung ulang dari data produk, bukan dari browser pembeli.

**Mengurus pesanan:**

1. Cocokkan **Kode pesanan** di chat WhatsApp dengan daftar di **Pesanan Merchandise**.
2. Setelah transfer diterima, ubah **Status** menjadi **Lunas**. Setelah barang diterima pembeli, ubah ke **Selesai**. Pesanan yang tidak jadi diubah ke **Batal**.
3. Isi **Catatan panitia** bila perlu (ongkos kirim, nomor resi), lalu tekan **Simpan**.

Pesanan yang dibuka pembeli tapi tidak dikirim di WhatsApp tetap tercatat dengan status **Baru**. Ubah ke **Batal** jika tidak ada chat masuk.

**Memasang laporan Google Sheet (sekali saja):**

Bisa memakai akun Google panitia mana pun. Sheet dan laporannya tersimpan di akun itu.

1. Buka [sheets.new](https://sheets.new) dan beri nama, misalnya `Laporan Pesanan Merchandise KOMITS 2025`.
2. Pilih menu **Ekstensi** > **Apps Script**. Hapus semua isi editor, tempel isi berkas `docs/laporan-merchandise/Kode.gs`, lalu tekan ikon **Simpan**.
3. Tekan **Terapkan** > **Deployment baru**. Di ikon roda gigi pilih **Aplikasi web**.
4. Isi **Jalankan sebagai**: `Saya` (akun yang sedang dipakai), dan **Yang memiliki akses**: `Siapa saja`. Tekan **Terapkan**.
5. Google meminta izin. Tekan **Izinkan akses**, pilih akun yang sama. Jika muncul "Google belum memverifikasi aplikasi ini", tekan **Lanjutan**, lalu **Buka ... (tidak aman)**, lalu **Izinkan**. Skrip ini hanya bisa menulis ke Sheet tersebut.
6. Salin **URL aplikasi web** (diawali `https://script.google.com/macros/s/` dan diakhiri `/exec`).
7. Di admin website, buka **Pengaturan Situs**, tempel ke **Link Apps Script laporan merchandise**, lalu **Simpan**.

Mulai saat itu, setiap pesanan baru dan setiap perubahan status masuk ke tab **Pesanan** di Sheet. Satu baris per barang: kode, tanggal, data pembeli (nama, WhatsApp, pengiriman, alamat, catatan), produk, pilihan, jumlah, harga, subtotal, total pesanan, status, dan catatan panitia. Pesanan yang tercatat sebelum Sheet dipasang masuk setelah dibuka lalu ditekan **Simpan** sekali.
Jangan menyebarkan link aplikasi web itu; siapa pun yang memegangnya bisa menulis ke Sheet. Jika link bocor, buat deployment baru lalu ganti link di Pengaturan Situs.

---

## 5. Menambah usaha OTM

Siapkan gambar flyer usaha (JPG atau PNG).

1. Di menu kiri, pilih **Usaha OTM**.
2. Tekan **Buat Baru**.
3. Isi **Nama usaha** dan pilih **Kategori**.
4. Isi **Deskripsi singkat** (apa yang dijual) dan **Catatan singkat** (lokasi atau info pengiriman).
5. Isi **Nomor WhatsApp penjual** diawali `62`, tanpa spasi. Contoh: `6281234567890`.
   Kosongkan jika tidak ada; tombol WhatsApp tidak akan tampil.
6. Di **Flyer**, tekan **Buat Baru**, pilih gambar, lalu **Simpan**. Ulangi bila flyer lebih dari satu.
7. (Opsional) Isi **Tayang sampai** jika iklan dibayar per bulan. Setelah tanggal itu, flyer hilang sendiri.
8. Tekan **Simpan**.

### Menyembunyikan usaha (tanpa menghapus)

1. Buka **Usaha OTM**, lalu klik nama usahanya.
2. Hilangkan centang **Aktif (tampil di website)**.
3. Tekan **Simpan**.

Untuk menampilkannya lagi, centang kembali **Aktif**.

---

## 6. Mengganti foto galeri kegiatan

Halaman **Tentang Kami** menampilkan **4 foto** dengan **Urutan** terkecil. Foto urutan terkecil tampil paling besar.

**Menambah foto:**

1. Di menu kiri, pilih **Galeri Kegiatan**.
2. Tekan **Buat Baru**.
3. Di **Foto**, tekan **Buat Baru**, pilih foto, lalu **Simpan**.
4. Isi **Urutan**: `1` untuk foto paling besar, lalu `2`, `3`, `4`.
5. Tekan **Simpan**.

**Mengganti foto lama:** buka fotonya, tekan tanda **×** pada foto, unggah foto baru, lalu **Simpan**.
Atau hapus fotonya: centang di daftar, lalu tekan **Hapus**.

---

## 7. Mengganti foto utama dan tulisan di Beranda

1. Di menu kiri, pilih **Beranda**.
2. Ubah **Judul utama** atau **Kalimat di bawah judul** bila perlu.
3. Di **Foto utama**, unggah foto kegiatan (sebaiknya foto mendatar).
4. Tekan **Simpan**.

---

## 8. Mengubah rekening, QRIS, kontak, dan link Google Form

Semua ada di satu tempat:

1. Di menu kiri, pilih **Pengaturan Situs**.
2. Ubah yang perlu:
   - **Kontak resmi**: nomor WhatsApp (diawali `62`), email, akun Instagram (tanpa `@`).
   - **Rekening donasi**: nama bank, nomor rekening (angka saja), atas nama.
   - **Rekening pembayaran merchandise**: rekening tujuan transfer pembeli merchandise. Kosongkan untuk memakai rekening donasi.
   - **Gambar QRIS**: unggah gambar QRIS (poster QRIS dari folder Drive juga bisa). Tampil besar di halaman Donasi (tidak dipakai untuk merchandise).
   - **Nomor konfirmasi donasi**: tekan **Tambah Nomor** untuk menambah orang; tekan ikon titik tiga lalu **Hapus** untuk menghapus.
   - **Link Google Form pengajuan bantuan**: tempel link dari Google Form (diawali `https://`). Tombolnya ada di halaman Pengajuan Bantuan.
   - **Nomor WhatsApp pemesanan merchandise** (opsional): diawali `62`.
   - **Link Apps Script laporan merchandise**: lihat bagian 4c.
   - **Biaya pasang flyer Usaha OTM per bulan**: contoh `Rp50.000`.
3. Tekan **Simpan**.

Perubahan langsung tampil di semua halaman.

---

## 9. Menambah pengurus yang boleh masuk admin (khusus Admin)

1. Di menu kiri, pilih **Pengguna**.
2. Tekan **Buat Baru**.
3. Isi **Email**, **Kata sandi**, dan **Nama**.
4. Pilih **Peran**:
   - **Editor**: hanya mengubah isi website (disarankan untuk sebagian besar pengurus).
   - **Admin**: semua akses, termasuk menambah dan menghapus pengguna.
5. Tekan **Simpan**, lalu beri tahu email dan kata sandinya kepada orang tersebut.

**Mengganti kata sandi orang lain:** buka **Pengguna**, klik namanya, tekan **Ubah Kata Sandi**,
isi kata sandi baru, lalu **Simpan**.

---

## 10. Struktur pengurus dan halaman Tentang Kami

- **Struktur Pengurus** (menu kiri): satu baris per jabatan. Di kolom **Nama**, tulis satu nama per baris.
  **Urutan** menentukan posisi di tabel (angka kecil di atas).
- **Tentang Kami** (menu kiri): latar belakang, visi, dan misi.
- **Galeri Kegiatan** (menu kiri): 4 foto di bagian Galeri kegiatan halaman Tentang Kami (lihat bagian 6).

### Mengubah tulisan Tentang Kami

1. Di menu kiri, pilih **Tentang Kami**.
2. Ganti isi **Latar belakang** dan **Visi**. Untuk **Misi**, tekan **Tambah** untuk poin baru, atau ikon titik tiga lalu **Hapus** untuk menghapus poin.
3. Tekan **Simpan**, lalu buka halaman Tentang Kami di website untuk memeriksa.

---

## Tips

- Setelah menyimpan, buka website di tab lain dan muat ulang halaman untuk melihat hasilnya.
- Muncul tulisan merah di bawah kolom? Bacalah pesannya. Biasanya ada kolom wajib yang belum diisi
  atau format nomor yang salah.
- Ragu menghapus? Untuk usaha, cukup matikan **Aktif**. Untuk penerima, hilangkan centang **Izin publikasi**.
