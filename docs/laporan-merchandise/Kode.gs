// Laporan pesanan merchandise KOMITS 2025.
// Tempel di Google Sheet milik panitia: Ekstensi > Apps Script. Langkahnya ada di docs/panduan-admin.md bagian 4c.
// Satu baris per barang. Website mengirim ulang pesanan setiap kali status berubah; baris dicari berdasarkan kode pesanan.

const NAMA_TAB = 'Pesanan'
const JUDUL = [
  'Kode pesanan',
  'Tanggal',
  'Nama pembeli',
  'No. WhatsApp',
  'Pengiriman',
  'Alamat',
  'Catatan pembeli',
  'Produk',
  'Pilihan',
  'Jumlah',
  'Harga satuan (Rp)',
  'Subtotal (Rp)',
  'Total pesanan (Rp)',
  'Status',
  'Catatan panitia',
]

function tab_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sh = ss.getSheetByName(NAMA_TAB)
  if (!sh) sh = ss.insertSheet(NAMA_TAB)
  if (sh.getLastRow() === 0) {
    sh.appendRow(JUDUL)
    sh.getRange(1, 1, 1, JUDUL.length).setFontWeight('bold')
    sh.setFrozenRows(1)
    sh.getRange('J:M').setNumberFormat('#,##0')
  }
  return sh
}

/** Nomor baris (urut naik) milik satu kode pesanan. */
function barisKode_(sh, kode) {
  const n = sh.getLastRow() - 1
  if (n < 1) return []
  const kolom = sh.getRange(2, 1, n, 1).getValues()
  const hasil = []
  for (let i = 0; i < n; i++) if (String(kolom[i][0]) === kode) hasil.push(i + 2)
  return hasil
}

function hapusBaris_(sh, daftar) {
  for (let i = daftar.length - 1; i >= 0; i--) sh.deleteRow(daftar[i])
}

// Awalan ' agar nomor WhatsApp dan teks berawalan = tidak dibaca sebagai angka atau rumus.
const teks_ = (v) => "'" + String(v == null ? '' : v)
const angka_ = (v) => (typeof v === 'number' ? v : Number(v) || 0)

function balas_(isi) {
  return ContentService.createTextOutput(JSON.stringify(isi)).setMimeType(ContentService.MimeType.JSON)
}

function doPost(e) {
  const kunci = LockService.getScriptLock()
  kunci.waitLock(20000)
  try {
    const data = JSON.parse(e.postData.contents)
    const sh = tab_()

    if (data.aksi === 'hapus') {
      hapusBaris_(sh, barisKode_(sh, String(data.kode)))
      return balas_({ ok: true })
    }

    const p = data.baris
    if (data.aksi !== 'simpan' || !p || !/^M-\d{6}-\d{4}$/.test(p.kode)) {
      return balas_({ ok: false, galat: 'data tidak dikenal' })
    }
    const barang = Array.isArray(p.barang) && p.barang.length > 0 ? p.barang : [{ nama: String(p.barang || ''), pilihan: '', jumlah: p.jumlahBarang, harga: '' }]
    const nilai = barang.map((b) => [
      teks_(p.kode),
      teks_(p.tanggal),
      teks_(p.nama),
      teks_(p.whatsapp),
      teks_(p.pengiriman),
      teks_(p.alamat),
      teks_(p.catatan),
      teks_(b.nama),
      teks_(b.pilihan),
      angka_(b.jumlah),
      angka_(b.harga),
      angka_(b.jumlah) * angka_(b.harga),
      angka_(p.total),
      teks_(p.status),
      teks_(p.catatanPanitia),
    ])

    // Pesanan lama ditulis ulang di posisi semula agar urutan tanggal tetap.
    const lama = barisKode_(sh, p.kode)
    let mulai = sh.getLastRow() + 1
    if (lama.length > 0) {
      mulai = lama[0]
      hapusBaris_(sh, lama)
      if (mulai <= sh.getLastRow()) sh.insertRowsBefore(mulai, nilai.length)
    }
    sh.getRange(mulai, 1, nilai.length, JUDUL.length).setValues(nilai)
    return balas_({ ok: true })
  } catch (err) {
    return balas_({ ok: false, galat: String(err) })
  } finally {
    kunci.releaseLock()
  }
}
