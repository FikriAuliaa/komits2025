import type { GlobalConfig } from 'payload'

import { isLoggedIn } from '../access'

export const RingkasanDana: GlobalConfig = {
  slug: 'ringkasan-dana',
  label: 'Ringkasan Dana',
  admin: {
    hideAPIURL: true,
    preview: () => '/laporan',
    group: 'Isi website',
    description: 'Diisi bendahara setiap ada laporan baru.',
  },
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  fields: [
    {
      name: 'danaTerkumpul',
      type: 'number',
      label: 'Dana terkumpul (Rp)',
      required: true,
      min: 0,
      admin: { description: 'Angka saja tanpa titik. Contoh: 4307500' },
    },
    {
      name: 'tanggalUpdate',
      type: 'date',
      label: 'Tanggal update terakhir',
      required: true,
      admin: {
        description: 'Tampil sebagai "Update terakhir" di Beranda, Laporan, dan Penerima.',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' },
      },
    },
  ],
}
