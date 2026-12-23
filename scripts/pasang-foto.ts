/**
 * Mengunggah foto utama Beranda dan 4 foto galeri (urutan 1-4).
 *
 *   FOTO_UTAMA=/path/a.jpg FOTO_GALERI=/path/b.jpg,/path/c.jpg,... npm run pasang-foto
 *
 * Galeri hanya diisi jika masih kosong. Keterangan foto bisa diubah di admin.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const KETERANGAN = 'Kegiatan KOMITS 2025'
const payload = await getPayload({ config })

const unggah = (filePath: string) =>
  payload.create({ collection: 'media', data: { alt: KETERANGAN }, filePath, overrideAccess: true })

if (process.env.FOTO_UTAMA) {
  const media = await unggah(process.env.FOTO_UTAMA)
  await payload.updateGlobal({ slug: 'beranda', data: { fotoUtama: media.id }, overrideAccess: true })
  payload.logger.info('Foto utama Beranda terpasang.')
}

const galeri = (process.env.FOTO_GALERI ?? '').split(',').filter(Boolean)
const { totalDocs } = await payload.count({ collection: 'galeri', overrideAccess: true })
if (galeri.length && totalDocs > 0) {
  payload.logger.info(`Galeri sudah berisi ${totalDocs} foto, dilewati.`)
} else {
  for (const [i, filePath] of galeri.entries()) {
    const media = await unggah(filePath)
    await payload.create({
      collection: 'galeri',
      data: { foto: media.id, caption: KETERANGAN, urutan: i + 1 },
      overrideAccess: true,
    })
  }
  payload.logger.info(`Galeri diisi ${galeri.length} foto.`)
}
process.exit(0)
