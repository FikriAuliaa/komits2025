import type { CollectionConfig } from 'payload'

import { isAdminUser, isLoggedIn } from '../access'
import { cacheBerkas } from '../lib/cache-berkas'

// Semua gambar: foto, flyer, QRIS.
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Gambar', plural: 'Gambar' },
  admin: {
    hideAPIURL: true,
    group: 'File',
    // Editor mengunggah file langsung dari formulir laporan, usaha, dan galeri.
    hidden: ({ user }) => !isAdminUser(user),
    description: 'Semua gambar yang pernah diunggah (foto, flyer, QRIS).',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Keterangan gambar (opsional)',
      admin: {
        description: 'Jelaskan isi gambar dalam satu kalimat, untuk pembaca tunanetra.',
      },
    },
  ],
  upload: {
    mimeTypes: ['image/*'],
    // Foto dari HP diperkecil agar tidak terlalu besar.
    resizeOptions: { width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true },
    modifyResponseHeaders: cacheBerkas,
  },
}
