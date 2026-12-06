import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

// File PDF (laporan keuangan).
export const Dokumen: CollectionConfig = {
  slug: 'dokumen',
  typescript: { interface: 'Dokumen' },
  labels: { singular: 'Dokumen PDF', plural: 'Dokumen PDF' },
  admin: {
    group: 'File',
    description: 'Semua file PDF yang pernah diunggah.',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [],
  upload: {
    mimeTypes: ['application/pdf'],
  },
}
