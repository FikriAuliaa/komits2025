import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

export const GaleriKegiatan: CollectionConfig = {
  slug: 'galeri',
  labels: { singular: 'Foto Kegiatan', plural: 'Galeri Kegiatan' },
  defaultSort: 'urutan',
  admin: {
    hideAPIURL: true,
    preview: () => '/tentang#galeri',
    defaultColumns: ['foto', 'urutan'],
    group: 'Isi website',
    description:
      'Foto kegiatan di halaman Tentang Kami. Hanya 4 foto dengan urutan terkecil yang tampil; foto urutan 1 tampil paling besar.',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    {
      name: 'foto',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto',
      required: true,
    },
    {
      name: 'urutan',
      type: 'number',
      label: 'Urutan',
      defaultValue: 10,
      admin: { description: 'Angka kecil tampil lebih dulu.' },
    },
  ],
}
