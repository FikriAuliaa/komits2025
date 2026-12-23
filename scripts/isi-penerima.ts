/**
 * Mengganti seluruh data Penerima Bantuan dengan DATA_PENERIMA (versi tanpa identitas).
 *
 *   npm run isi-penerima
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { DATA_PENERIMA } from './data-penerima'

const payload = await getPayload({ config })

const lama = await payload.delete({ collection: 'penerima', where: { id: { exists: true } }, overrideAccess: true })
payload.logger.info(`Data penerima lama dihapus: ${lama.docs.length}.`)

for (const data of DATA_PENERIMA) {
  await payload.create({ collection: 'penerima', data: data as never, overrideAccess: true })
}
payload.logger.info(`Data penerima baru: ${DATA_PENERIMA.length}.`)
process.exit(0)
