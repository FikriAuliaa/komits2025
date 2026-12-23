// Dari "List Penerima Bantuan.xlsx" (sheet tanpa identitas) di folder materi website, Desember 2026.
export const DATA_PENERIMA = [
  {
    nama: 'Mahasiswi 1',
    fakultas: 'FSAD',
    status: 'lolos',
    jenisBantuan: 'Bantuan Orang Tua Asuh (Juni–November 2026)',
    keterangan: 'Penerima KIP-K',
  },
  { nama: 'Mahasiswa 1', fakultas: 'FSAD', status: 'mundur' },
  { nama: 'Mahasiswa 2', fakultas: 'FTIRS', status: 'mundur' },
  {
    nama: 'Mahasiswa 3',
    fakultas: 'FTSPK',
    status: 'lolos',
    jenisBantuan:
      'Bantuan biaya kost KOMITS 2025 sebesar Rp1.500.000\nBantuan biaya hidup bulanan Group Orang Tua Teknik Sipil selama 6 bulan',
    keterangan: 'Penerima KIP-K',
  },
  { nama: 'Mahasiswi 2', fakultas: 'FSAD', status: 'tidak-lolos' },
  {
    nama: 'Mahasiswa 4',
    fakultas: 'FTSPK',
    status: 'lolos',
    jenisBantuan:
      'Perijinan tinggal di asrama, KOMITS 2025 follow up ke IKOMA ITS\nBantuan biaya hidup bulanan Group Orang Tua Teknik Sipil selama 6 bulan',
    keterangan: 'Penerima KIP-K',
  },
  {
    nama: 'Mahasiswa 5',
    fakultas: 'FTK',
    status: 'lolos',
    jenisBantuan:
      'Bantuan tambahan dana pembelian laptop dari donatur KOMITS 2025\nBantuan biaya hidup bulanan dari KOMITS 2025 selama 6 bulan',
    keterangan: 'Penerima KIP-K',
  },
  {
    nama: 'Mahasiswa 7',
    fakultas: 'FTSPK',
    status: 'lolos',
    jenisBantuan:
      'Bantuan tambahan dana pembelian laptop dari donatur KOMITS 2025\nBantuan biaya hidup bulanan dari KOMITS 2025 selama 6 bulan\nPerijinan tinggal di asrama, KOMITS 2025 follow up ke IKOMA ITS',
    keterangan:
      'Penerima KIP-K\nTidak mendapat kiriman dari orang tua untuk biaya hidup\nUntuk ijin tempat tinggal di asrama ITS masih menunggu jawaban dari IKOMA ITS pada bulan Januari 2027',
  },
  {
    nama: 'Mahasiswi 3',
    fakultas: 'FTEIC',
    status: 'lolos',
    jenisBantuan: 'Bantuan pembelian handphone untuk keperluan kuliah',
    keterangan:
      'Penerima beasiswa\nAnak yatim dan pekerjaan ibu sebagai pengupas bawang di pasar\nHP sudah rusak sehingga kesulitan dalam beberapa tugas kuliah yang harus menggunakan HP',
  },
  {
    nama: 'Mahasiswa 8',
    fakultas: 'FTEIC',
    status: 'lolos',
    jenisBantuan: 'Perijinan tinggal di asrama, KOMITS 2025 follow up ke IKOMA ITS',
    keterangan:
      'Penerima KIP-K\nTidak mendapat kiriman dari orang tua untuk biaya hidup\nMencari tambahan penghasilan untuk biaya hidup dari honor bekerja tambahan\nUntuk ijin tempat tinggal di asrama ITS, sedang berproses di tata usaha Departemen',
  },
  {
    nama: 'Mahasiswa 9',
    fakultas: 'FTSPK',
    status: 'lolos',
    jenisBantuan:
      'Bantuan tambahan dana perbaikan laptop dari donatur KOMITS 2025\nBantuan biaya kost selama 6 bulan\nPerijinan tinggal di asrama dari IKOMA ITS\nRekomendasi untuk kemudahan pembayaran UKT dan IPI karena mahasiswa yang bersangkutan terancam putus kuliah',
    keterangan:
      'Mahasiswa jalur masuk mandiri reguler\nTidak mendapat kiriman dari orang tua untuk biaya hidup, karena ayah sakit keras dan pailit usahanya. Biaya hidup keluarga berasal dari penjualan sisa aset\nMencari tambahan penghasilan untuk biaya hidup dari honor bekerja tambahan\nUntuk ijin tempat tinggal di asrama ITS, tidak dapat dikabulkan karena bukan penerima KIP-K\nKOMITS 2025 membantu mahasiswa yang bersangkutan untuk memproses keringanan pembayaran UKT dan IPI sampai rumahnya terjual',
  },
].map((row, i) => ({ ...row, urutan: i + 1, izinPublikasi: true }))
