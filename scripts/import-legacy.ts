/**
 * Mengambil data dari situs lama (https://komits2025.org/api/...) lalu mengisi CMS:
 *  - Laporan donasi: PDF diunduh dan diunggah ulang ke storage baru (tidak hotlink).
 *  - Usaha OTM: flyer diunduh dan dipasang ke usaha yang namanya cocok.
 *  - Penerima bantuan & ringkasan dana: hanya jika di CMS masih kosong.
 * Endpoint `about` dan `jobs` diabaikan (profil sudah diisi dari brief lewat seed).
 *
 *   npm run seed            # jalankan dulu
 *   npm run import-legacy
 *
 * Aman dijalankan berulang: data yang sudah ada tidak digandakan.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const LEGACY = process.env.LEGACY_URL || 'https://komits2025.org'

type LegacyReport = { title: string; downloadUrl: string; date: string }
type LegacyShop = {
  title: string
  images?: string[]
  whatsapp?: string
  categories?: string
  note?: string
}
type LegacyBeneficiary = { name: string; type: string; date: string; note?: string }
type LegacySummary = { collectedDonation: string; lastUpdated: string }

// Nama periode resmi dari brief, berdasarkan tanggal unggah.
const PERIODE_BRIEF: Record<string, string> = {
  '2026-04-07': 'Januari–Maret 2026',
  '2026-01-05': 'Januari 2026',
}

const tgl = (ymd: string) => `${ymd}T12:00:00.000Z`

const payload = await getPayload({ config })
const log = (msg: string) => payload.logger.info(msg)

async function getJson<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${LEGACY}/api/${endpoint}`)
  if (!res.ok) throw new Error(`Gagal mengambil ${endpoint}: HTTP ${res.status}`)
  return (await res.json()) as T
}

async function unduh(pathOrUrl: string) {
  const url = pathOrUrl.startsWith('http') ? pathOrUrl : `${LEGACY}${encodeURI(pathOrUrl)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Gagal mengunduh ${url}: HTTP ${res.status}`)
  const data = Buffer.from(await res.arrayBuffer())
  return { data, mimetype: res.headers.get('content-type') || 'application/octet-stream' }
}

/** "1767587853294-Juragan Laundry.png" -> "juragan-laundry.png" */
function namaFileBersih(original: string) {
  const tanpaPrefix = decodeURIComponent(original.split('/').pop() || original).replace(/^\d{10,}-/, '')
  const titik = tanpaPrefix.lastIndexOf('.')
  const ext = titik > 0 ? tanpaPrefix.slice(titik).toLowerCase() : ''
  const dasar = (titik > 0 ? tanpaPrefix.slice(0, titik) : tanpaPrefix)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${dasar}${ext}`
}

async function unggah(collection: 'dokumen' | 'media', sumber: string, alt?: string) {
  const nama = namaFileBersih(sumber)
  const ada = await payload.find({
    collection,
    where: { filename: { equals: nama } },
    limit: 1,
    depth: 0,
  })
  if (ada.docs[0]) return ada.docs[0].id

  const { data, mimetype } = await unduh(sumber)
  const doc = await payload.create({
    collection,
    data: (collection === 'media' ? { alt } : {}) as never,
    file: { data, mimetype, name: nama, size: data.length },
  })
  log(`  diunggah: ${nama} (${Math.round(data.length / 1024)} KB)`)
  return doc.id
}

// ---------- Laporan ----------
log('Laporan donasi…')
const reports = await getJson<LegacyReport[]>('donation-reports')
for (const r of reports) {
  const sudah = await payload.find({
    collection: 'laporan',
    where: { tanggalUnggah: { equals: tgl(r.date) } },
    limit: 1,
    depth: 0,
  })
  if (sudah.docs[0]) {
    log(`  sudah ada: ${sudah.docs[0].periode}`)
    continue
  }
  const fileId = await unggah('dokumen', r.downloadUrl)
  const periode = PERIODE_BRIEF[r.date] || r.title.replace(/^laporan keuangan\s*-?\s*/i, '').trim()
  await payload.create({
    collection: 'laporan',
    data: {
      periode,
      tahun: Number(r.date.slice(0, 4)),
      tanggalUnggah: tgl(r.date),
      fileGabungan: fileId,
    },
  })
  log(`  dibuat: ${periode}`)
}

// ---------- Usaha OTM ----------
log('Usaha OTM…')
const shops = await getJson<LegacyShop[]>('marketplace')
const semuaUsaha = await payload.find({ collection: 'usaha', limit: 200, depth: 0, overrideAccess: true })
for (const s of shops) {
  const judul = s.title.trim().toLowerCase()
  let usaha = semuaUsaha.docs.find((u) => {
    const n = u.nama.trim().toLowerCase()
    return judul === n || judul.startsWith(n)
  })
  if (!usaha) {
    const wa = (s.whatsapp || '').replace(/\D/g, '')
    usaha = await payload.create({
      collection: 'usaha',
      data: {
        nama: s.title.trim(),
        kategori: 'lainnya',
        deskripsi: (s.categories || '').split('#').join(', '),
        catatan: (s.note || '').split('\n')[0],
        whatsapp: /^62\d{8,13}$/.test(wa) ? wa : '',
        aktif: true,
      },
    })
    log(`  usaha baru dibuat: ${usaha.nama} (periksa kategori dan catatannya di admin)`)
  }
  if (Array.isArray(usaha.flyer) && usaha.flyer.length > 0) {
    log(`  flyer sudah ada: ${usaha.nama}`)
    continue
  }
  const ids: number[] = []
  for (const [i, img] of (s.images || []).entries()) {
    const alt = `Flyer ${usaha.nama}${(s.images || []).length > 1 ? ` (${i + 1})` : ''}`
    ids.push((await unggah('media', `/images/${img}`, alt)) as number)
  }
  if (ids.length) {
    await payload.update({ collection: 'usaha', id: usaha.id, data: { flyer: ids } })
    log(`  flyer dipasang: ${usaha.nama} (${ids.length} gambar)`)
  }
}

// ---------- Penerima (hanya jika kosong) ----------
const { totalDocs: jumlahPenerima } = await payload.count({ collection: 'penerima', overrideAccess: true })
if (jumlahPenerima === 0) {
  log('Penerima bantuan…')
  const jenisMap: Record<string, 'dana' | 'laptop' | 'sarana' | 'lainnya'> = {
    dana: 'dana',
    laptop: 'laptop',
    'sarana belajar': 'sarana',
  }
  for (const b of await getJson<LegacyBeneficiary[]>('beneficiaries')) {
    await payload.create({
      collection: 'penerima',
      data: {
        nama: b.name,
        jenis: jenisMap[b.type.toLowerCase()] || 'lainnya',
        tanggal: tgl(b.date),
        keterangan: b.note || '',
        // Sudah tampil publik di situs lama.
        izinPublikasi: true,
      },
    })
    log(`  dibuat: ${b.name}`)
  }
}

// ---------- Ringkasan dana (hanya jika kosong) ----------
const ringkasan = await payload.findGlobal({ slug: 'ringkasan-dana', depth: 0 })
if (!ringkasan.danaTerkumpul) {
  const s = await getJson<LegacySummary>('donation-summary')
  await payload.updateGlobal({
    slug: 'ringkasan-dana',
    data: { danaTerkumpul: Number(s.collectedDonation), tanggalUpdate: tgl(s.lastUpdated) },
  })
  log('Ringkasan dana diisi dari situs lama.')
}

log('Import selesai.')
process.exit(0)
