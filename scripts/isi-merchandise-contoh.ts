/**
 * Mengisi produk CONTOH agar tampilan toko merchandise bisa dicek klien. Nama diawali "[Contoh]"
 * dan fotonya gambar polos bertuliskan "FOTO CONTOH"; harga dan stok bukan data asli.
 *
 *   npm run merchandise-contoh            # isi (produk yang sudah ada tidak diduplikasi)
 *   HAPUS=1 npm run merchandise-contoh    # hapus semua produk contoh beserta fotonya
 *
 * Ke VPS: SKRIP=merchandise-contoh bash deploy/seed-vps.sh root@IP
 */
import config from '@payload-config'
import { getPayload } from 'payload'
import sharp from 'sharp'

const AWALAN = '[Contoh]'

type Contoh = {
  nama: string
  harga: number
  stok?: number
  namaPilihan?: string
  pilihan?: string[]
  deskripsi: string[]
  warna: string
  foto: string[]
}

const PRODUK: Contoh[] = [
  {
    nama: 'Kaos KOMITS 2025',
    harga: 85000,
    stok: 25,
    namaPilihan: 'Ukuran',
    pilihan: ['S', 'M', 'L', 'XL'],
    deskripsi: ['Kaos katun lengan pendek', 'Sablon logo KOMITS 2025 di depan'],
    warna: '#0078BF',
    foto: ['Kaos', 'Kaos (belakang)'],
  },
  {
    nama: 'Totebag KOMITS 2025',
    harga: 45000,
    deskripsi: ['Tas kanvas dengan tali panjang', 'Muat laptop 14 inci'],
    warna: '#2C2C2A',
    foto: ['Totebag'],
  },
  {
    nama: 'Tumbler KOMITS 2025',
    harga: 65000,
    stok: 10,
    namaPilihan: 'Warna',
    pilihan: ['Biru', 'Hitam'],
    deskripsi: ['Botol minum stainless 500 ml', 'Tutup ulir anti bocor'],
    warna: '#005C94',
    foto: ['Tumbler', 'Tumbler (tutup)'],
  },
  {
    nama: 'Gantungan Kunci KOMITS',
    harga: 15000,
    deskripsi: ['Gantungan kunci akrilik dua sisi'],
    warna: '#24976A',
    foto: ['Gantungan kunci'],
  },
  {
    nama: 'Topi KOMITS 2025',
    harga: 55000,
    stok: 0,
    deskripsi: ['Topi baseball dengan bordir logo', 'Contoh produk yang stoknya habis'],
    warna: '#B8860B',
    foto: ['Topi'],
  },
]

function gambar(judul: string, warna: string) {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800">
  <rect width="800" height="800" fill="${warna}"/>
  <rect x="40" y="40" width="720" height="720" fill="none" stroke="#ffffff" stroke-opacity="0.5" stroke-width="4" stroke-dasharray="16 12"/>
  <text x="400" y="380" font-family="Arial, sans-serif" font-size="64" font-weight="700" fill="#ffffff" text-anchor="middle">${esc(judul)}</text>
  <text x="400" y="460" font-family="Arial, sans-serif" font-size="36" fill="#ffffff" fill-opacity="0.85" text-anchor="middle">FOTO CONTOH</text>
</svg>`
  return sharp(Buffer.from(svg)).png().toBuffer()
}

const payload = await getPayload({ config })

const lama = await payload.find({
  collection: 'merchandise',
  where: { nama: { like: AWALAN } },
  limit: 100,
  depth: 0,
  overrideAccess: true,
})

if (process.env.HAPUS === '1') {
  for (const m of lama.docs) {
    const mediaIds = [m.foto, ...(m.fotoLain ?? [])].filter((x): x is number => typeof x === 'number')
    await payload.delete({ collection: 'merchandise', id: m.id, overrideAccess: true })
    for (const id of mediaIds) await payload.delete({ collection: 'media', id, overrideAccess: true }).catch(() => {})
  }
  payload.logger.info(`Produk contoh dihapus: ${lama.docs.length}`)
  process.exit(0)
}

const sudahAda = new Set(lama.docs.map((m) => m.nama))
let dibuat = 0
for (const [i, p] of PRODUK.entries()) {
  const nama = `${AWALAN} ${p.nama}`
  if (sudahAda.has(nama)) continue

  const mediaIds: number[] = []
  for (const [j, judul] of p.foto.entries()) {
    const data = await gambar(judul, p.warna)
    const slug = p.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const media = await payload.create({
      collection: 'media',
      data: { alt: `Foto contoh ${judul}` },
      file: { data, mimetype: 'image/png', name: `contoh-${slug}-${j + 1}.png`, size: data.length },
      overrideAccess: true,
    })
    mediaIds.push(media.id)
  }

  await payload.create({
    collection: 'merchandise',
    data: {
      nama,
      harga: p.harga,
      stok: p.stok,
      namaPilihan: p.namaPilihan,
      pilihan: p.pilihan?.map((x) => ({ nama: x })),
      deskripsi: [...p.deskripsi, 'Produk contoh untuk uji tampilan, bukan produk asli.'].join('\n'),
      foto: mediaIds[0],
      fotoLain: mediaIds.slice(1),
      tampil: true,
      urutan: (i + 1) * 10,
    },
    overrideAccess: true,
  })
  dibuat++
}
payload.logger.info(`Produk contoh dibuat: ${dibuat} (sudah ada sebelumnya: ${sudahAda.size})`)
process.exit(0)
