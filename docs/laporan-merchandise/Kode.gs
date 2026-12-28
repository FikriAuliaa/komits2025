// Laporan pesanan merchandise KOMITS 2025.
// Tempel di Google Sheet milik komits2025@gmail.com: Ekstensi > Apps Script. Langkahnya ada di docs/panduan-admin.md bagian 4c.
// Website mengirim setiap pesanan (dan setiap perubahan status) ke sini; baris dicari berdasarkan kode pesanan.

const NAMA_TAB = 'Pesanan'
const KOLOM = [
  ['kode', 'Kode pesanan'],
  ['tanggal', 'Tanggal'],
  ['nama', 'Nama pembeli'],
  ['whatsapp', 'No. WhatsApp'],
  ['pengiriman', 'Pengiriman'],
  ['alamat', 'Alamat'],
  ['barang', 'Barang'],
  ['jumlahBarang', 'Jumlah barang'],
  ['total', 'Total (Rp)'],
  ['status', 'Status'],
  ['catatan', 'Catatan pembeli'],
  ['catatanPanitia', 'Catatan panitia'],
]

function tab_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sh = ss.getSheetByName(NAMA_TAB)
  if (!sh) sh = ss.insertSheet(NAMA_TAB)
  if (sh.getLastRow() === 0) {
    sh.appendRow(KOLOM.map((k) => k[1]))
    sh.getRange(1, 1, 1, KOLOM.length).setFontWeight('bold')
    sh.setFrozenRows(1)
    sh.getRange('H:I').setNumberFormat('#,##0')
  }
  return sh
}

function barisKe_(sh, kode) {
  const n = sh.getLastRow() - 1
  if (n < 1) return 0
  const kodeKolom = sh.getRange(2, 1, n, 1).getValues()
  for (let i = 0; i < n; i++) if (String(kodeKolom[i][0]) === kode) return i + 2
  return 0
}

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
      const r = barisKe_(sh, String(data.kode))
      if (r) sh.deleteRow(r)
      return balas_({ ok: true })
    }

    if (data.aksi !== 'simpan' || !data.baris || !/^M-\d{6}-\d{4}$/.test(data.baris.kode)) {
      return balas_({ ok: false, galat: 'data tidak dikenal' })
    }
    const nilai = KOLOM.map((k) => {
      const v = data.baris[k[0]]
      // Awalan ' agar nomor WhatsApp dan teks berawalan = tidak dibaca sebagai angka atau rumus.
      return typeof v === 'number' ? v : "'" + String(v == null ? '' : v)
    })
    const r = barisKe_(sh, data.baris.kode)
    if (r) sh.getRange(r, 1, 1, KOLOM.length).setValues([nilai])
    else sh.appendRow(nilai)
    return balas_({ ok: true })
  } catch (err) {
    return balas_({ ok: false, galat: String(err) })
  } finally {
    kunci.releaseLock()
  }
}
