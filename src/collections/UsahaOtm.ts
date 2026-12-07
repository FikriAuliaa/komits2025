import type { CollectionConfig, Where } from 'payload'

import { isLoggedIn } from '../access'

export const KATEGORI_USAHA = [
  { label: 'Makanan', value: 'makanan' },
  { label: 'Jasa', value: 'jasa' },
  { label: 'Fashion', value: 'fashion' },
  { label: 'Rumah tangga', value: 'rumah' },
  { label: 'Lainnya', value: 'lainnya' },
] as const

/** Usaha yang tampil di publik: aktif dan belum lewat tanggal "tayang sampai". */
export const usahaTayangWhere = (): Where => {
  const awalHariIni = new Date()
  awalHariIni.setHours(0, 0, 0, 0)
  return {
    and: [
      { aktif: { equals: true } },
      {
        or: [
          { tayangSampai: { exists: false } },
          { tayangSampai: { greater_than_equal: awalHariIni.toISOString() } },
        ],
      },
    ],
  }
}

export const UsahaOtm: CollectionConfig = {
  slug: 'usaha',
  labels: { singular: 'Usaha OTM', plural: 'Usaha OTM' },
  defaultSort: '-createdAt',
  admin: {
    hideAPIURL: true,
    preview: () => '/usaha',
    useAsTitle: 'nama',
    defaultColumns: ['nama', 'kategori', 'aktif', 'tayangSampai'],
    group: 'Isi website',
    description:
      'Flyer usaha orang tua dan mahasiswa. Matikan "Aktif" untuk menyembunyikan tanpa menghapus.',
  },
  access: {
    read: ({ req }) => (req.user ? true : usahaTayangWhere()),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    {
      name: 'nama',
      type: 'text',
      label: 'Nama usaha',
      required: true,
    },
    {
      name: 'kategori',
      type: 'select',
      label: 'Kategori',
      required: true,
      options: [...KATEGORI_USAHA],
    },
    {
      name: 'deskripsi',
      type: 'text',
      label: 'Deskripsi singkat',
      admin: { description: 'Apa yang dijual. Contoh: Dendeng basah, rendang, ayam bakar' },
    },
    {
      name: 'catatan',
      type: 'text',
      label: 'Catatan singkat',
      admin: { description: 'Lokasi atau info pengiriman. Contoh: Dikirim dari Bogor, Rabu–Jumat' },
    },
    {
      name: 'whatsapp',
      type: 'text',
      label: 'Nomor WhatsApp penjual (opsional)',
      admin: {
        description:
          'Awali dengan 62, tanpa spasi atau tanda +. Contoh: 6281234567890. Kosongkan jika tidak ada, tombol WhatsApp akan disembunyikan.',
      },
      validate: (value: unknown) => {
        if (!value) return true
        return /^62\d{8,13}$/.test(String(value))
          ? true
          : 'Format salah. Awali dengan 62 lalu angka saja, contoh: 6281234567890'
      },
    },
    {
      name: 'flyer',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: 'Flyer',
      admin: { description: 'Satu gambar atau lebih. Gambar pertama tampil di daftar.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'aktif',
          type: 'checkbox',
          label: 'Aktif (tampil di website)',
          defaultValue: true,
          admin: { width: '50%' },
        },
        {
          name: 'tayangSampai',
          type: 'date',
          label: 'Tayang sampai (opsional)',
          admin: {
            width: '50%',
            description: 'Setelah tanggal ini, flyer otomatis tidak tampil.',
            date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' },
          },
        },
      ],
    },
  ],
}
