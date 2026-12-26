import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

export const STATUS_VERIFIKASI = [
  { label: 'Lolos', value: 'lolos' },
  { label: 'Mundur', value: 'mundur' },
  { label: 'Tidak lolos', value: 'tidak-lolos' },
] as const

export const PenerimaBantuan: CollectionConfig = {
  slug: 'penerima',
  labels: { singular: 'Penerima Bantuan', plural: 'Penerima Bantuan' },
  defaultSort: 'urutan',
  admin: {
    hideAPIURL: true,
    preview: () => '/penerima',
    useAsTitle: 'nama',
    defaultColumns: ['urutan', 'nama', 'fakultas', 'status', 'izinPublikasi'],
    group: 'Isi website',
    description:
      'Jangan tulis nama asli, NIM, atau asal daerah. Pakai sebutan seperti "Mahasiswa 1". Kolom yang tampil di website diatur di Pengaturan Situs.',
  },
  access: {
    read: ({ req }) => (req.user ? true : { izinPublikasi: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'nama',
          type: 'text',
          label: 'Sebutan (tanpa identitas)',
          required: true,
          admin: { width: '50%', description: 'Contoh: Mahasiswa 1, Mahasiswi 2' },
        },
        {
          name: 'fakultas',
          type: 'text',
          label: 'Fakultas',
          admin: { width: '25%', description: 'Contoh: FTSPK' },
        },
        {
          name: 'urutan',
          type: 'number',
          label: 'No. urut',
          admin: { width: '25%', description: 'Angka kecil tampil di atas.' },
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      label: 'Status verifikasi',
      required: true,
      defaultValue: 'lolos',
      options: [...STATUS_VERIFIKASI],
    },
    {
      name: 'jenisBantuan',
      type: 'textarea',
      label: 'Jenis bantuan',
      admin: { description: 'Satu bantuan per baris. Kosongkan jika status Mundur atau Tidak lolos.' },
    },
    {
      name: 'keterangan',
      type: 'textarea',
      label: 'Keterangan (opsional)',
      admin: { description: 'Satu poin per baris. Hindari detail yang bisa mengenali mahasiswa.' },
    },
    {
      name: 'izinPublikasi',
      type: 'checkbox',
      label: 'Tampilkan di website',
      defaultValue: true,
    },
  ],
}
