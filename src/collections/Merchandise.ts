import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

export const Merchandise: CollectionConfig = {
  slug: 'merchandise',
  labels: { singular: 'Merchandise', plural: 'Merchandise' },
  defaultSort: 'urutan',
  admin: {
    hideAPIURL: true,
    preview: () => '/merchandise',
    useAsTitle: 'nama',
    defaultColumns: ['nama', 'harga', 'tampil', 'urutan'],
    group: 'Isi website',
    description: 'Produk merchandise KOMITS 2025. Pembeli memesan lewat WhatsApp panitia.',
  },
  access: {
    read: ({ req }) => (req.user ? true : { tampil: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'nama', type: 'text', label: 'Nama produk', required: true, admin: { width: '60%' } },
        {
          name: 'harga',
          type: 'text',
          label: 'Harga',
          required: true,
          admin: { width: '40%', description: 'Contoh: Rp85.000' },
        },
      ],
    },
    {
      name: 'deskripsi',
      type: 'textarea',
      label: 'Deskripsi singkat (opsional)',
      admin: { description: 'Bahan, ukuran, atau warna yang tersedia.' },
    },
    {
      name: 'foto',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto produk',
      admin: { description: 'Sebaiknya foto persegi.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'tampil',
          type: 'checkbox',
          label: 'Tampil di website',
          defaultValue: true,
          admin: { width: '50%' },
        },
        {
          name: 'urutan',
          type: 'number',
          label: 'Urutan',
          admin: { width: '50%', description: 'Angka kecil tampil lebih dulu.' },
        },
      ],
    },
  ],
}
