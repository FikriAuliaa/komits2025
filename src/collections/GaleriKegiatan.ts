import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

export const GaleriKegiatan: CollectionConfig = {
  slug: 'galeri',
  labels: { singular: 'Foto Kegiatan', plural: 'Galeri Kegiatan' },
  defaultSort: 'urutan',
  admin: {
    hideAPIURL: true,
    preview: () => '/',
    useAsTitle: 'caption',
    defaultColumns: ['caption', 'tanggal', 'urutan'],
    group: 'Isi website',
    description:
      'Foto kegiatan di Beranda. Hanya 4 foto dengan urutan terkecil yang tampil; foto urutan 1 tampil paling besar.',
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
      name: 'caption',
      type: 'text',
      label: 'Keterangan foto',
      required: true,
      admin: { description: 'Nama kegiatan. Contoh: Penyerahan laptop' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'tanggal',
          type: 'date',
          label: 'Tanggal kegiatan (opsional)',
          admin: {
            width: '50%',
            date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' },
          },
        },
        {
          name: 'urutan',
          type: 'number',
          label: 'Urutan',
          defaultValue: 10,
          admin: { width: '50%', description: 'Angka kecil tampil lebih dulu.' },
        },
      ],
    },
  ],
}
