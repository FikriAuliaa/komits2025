import type { CollectionConfig } from 'payload'

import { isAdminUser, isLoggedIn } from '../access'
import { cacheBerkas } from '../lib/cache-berkas'

// File PDF (laporan keuangan).
export const Dokumen: CollectionConfig = {
  slug: 'dokumen',
  typescript: { interface: 'Dokumen' },
  labels: { singular: 'Dokumen PDF', plural: 'Dokumen PDF' },
  admin: {
    hideAPIURL: true,
    group: 'File',
    // Editor mengunggah file langsung dari formulir laporan, usaha, dan galeri.
    hidden: ({ user }) => !isAdminUser(user),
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
    modifyResponseHeaders: cacheBerkas,
  },
}
