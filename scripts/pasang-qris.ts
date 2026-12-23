/**
 * Mengunggah gambar QRIS dan memasangnya di Pengaturan Situs.
 *
 *   QRIS_FILE=/path/qris.jpeg npm run pasang-qris
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const filePath = process.env.QRIS_FILE
if (!filePath) throw new Error('Isi QRIS_FILE dengan path gambar QRIS.')

const payload = await getPayload({ config })
const media = await payload.create({
  collection: 'media',
  data: { alt: 'QRIS donasi KOMITS 2025' },
  filePath,
  overrideAccess: true,
})
await payload.updateGlobal({ slug: 'pengaturan', data: { qris: media.id }, overrideAccess: true })
payload.logger.info(`QRIS terpasang (media ${media.id}).`)
process.exit(0)
