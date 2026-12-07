import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

export const Pengurus: CollectionConfig = {
  slug: 'pengurus',
  labels: { singular: 'Jabatan Pengurus', plural: 'Struktur Pengurus' },
  defaultSort: 'urutan',
  admin: {
    hideAPIURL: true,
    preview: () => '/tentang',
    useAsTitle: 'jabatan',
    defaultColumns: ['jabatan', 'urutan'],
    group: 'Isi website',
    description: 'Tabel struktur pengurus di halaman Tentang Kami. Satu baris per jabatan.',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    {
      name: 'jabatan',
      type: 'text',
      label: 'Jabatan',
      required: true,
      admin: { description: 'Contoh: Bendahara' },
    },
    {
      name: 'nama',
      type: 'textarea',
      label: 'Nama',
      required: true,
      admin: { description: 'Satu nama per baris.' },
    },
    {
      name: 'urutan',
      type: 'number',
      label: 'Urutan',
      defaultValue: 10,
      admin: { description: 'Angka kecil tampil lebih atas.' },
    },
  ],
}
