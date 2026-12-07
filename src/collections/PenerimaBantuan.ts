import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

export const JENIS_BANTUAN = [
  { label: 'Dana', value: 'dana' },
  { label: 'Laptop', value: 'laptop' },
  { label: 'Sarana belajar', value: 'sarana' },
  { label: 'Lainnya', value: 'lainnya' },
] as const

export const PenerimaBantuan: CollectionConfig = {
  slug: 'penerima',
  labels: { singular: 'Penerima Bantuan', plural: 'Penerima Bantuan' },
  defaultSort: '-tanggal',
  admin: {
    hideAPIURL: true,
    preview: () => '/penerima',
    useAsTitle: 'nama',
    defaultColumns: ['nama', 'jenis', 'tanggal', 'izinPublikasi'],
    group: 'Isi website',
    description: 'Hanya penerima yang dicentang "Izin publikasi" yang tampil di website.',
  },
  access: {
    // Pengunjung hanya melihat penerima yang sudah memberi izin.
    read: ({ req }) => (req.user ? true : { izinPublikasi: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    {
      name: 'nama',
      type: 'text',
      label: 'Nama atau inisial',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'jenis',
          type: 'select',
          label: 'Jenis bantuan',
          required: true,
          options: [...JENIS_BANTUAN],
          admin: { width: '50%' },
        },
        {
          name: 'tanggal',
          type: 'date',
          label: 'Tanggal',
          required: true,
          admin: {
            width: '50%',
            date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' },
          },
        },
      ],
    },
    {
      name: 'keterangan',
      type: 'text',
      label: 'Keterangan (opsional)',
      admin: { description: 'Contoh: Pinjaman sampai beasiswa cair' },
    },
    {
      name: 'izinPublikasi',
      type: 'checkbox',
      label: 'Izin publikasi: penerima setuju namanya ditampilkan di website',
      defaultValue: false,
    },
  ],
}
