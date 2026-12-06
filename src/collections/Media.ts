import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

// Semua gambar: foto, flyer, QRIS.
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Gambar', plural: 'Gambar' },
  admin: {
    group: 'File',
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
  },
}
