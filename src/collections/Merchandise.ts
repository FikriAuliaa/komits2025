import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

export const Merchandise: CollectionConfig = {
  slug: 'merchandise',
  labels: { singular: 'Merchandise', plural: 'Merchandise' },
  defaultSort: 'urutan',
  admin: {
    hideAPIURL: true,
    preview: (doc) => (doc?.id ? `/merchandise/${doc.id}` : '/merchandise'),
    useAsTitle: 'nama',
    defaultColumns: ['nama', 'harga', 'stok', 'tampil', 'urutan'],
    group: 'Isi website',
    description:
      'Produk merchandise KOMITS 2025. Pembeli memilih produk di website, lalu mengirim pesanan dan bukti transfer lewat WhatsApp panitia. Rekening pembayarannya diatur di Pengaturan Situs, bagian Rekening pembayaran merchandise.',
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
          type: 'number',
          label: 'Harga (Rp)',
          required: true,
          min: 0,
          admin: { width: '40%', description: 'Angka saja, tanpa titik. Contoh: 85000' },
        },
      ],
    },
    {
      name: 'deskripsi',
      type: 'textarea',
      label: 'Deskripsi',
      admin: { description: 'Bahan, ukuran, warna, dan keterangan lain. Satu baris satu poin.' },
    },
    {
      name: 'foto',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto utama',
      required: true,
      admin: { description: 'Foto persegi tampil paling rapi.' },
    },
    {
      name: 'fotoLain',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      maxRows: 5,
      label: 'Foto lain (opsional)',
      admin: { description: 'Tampil di halaman detail produk. Maksimal 5 foto.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'namaPilihan',
          type: 'text',
          label: 'Nama pilihan (opsional)',
          admin: { width: '40%', description: 'Contoh: Ukuran, atau Warna.' },
        },
        {
          name: 'pilihan',
          type: 'array',
          label: 'Daftar pilihan',
          labels: { singular: 'Pilihan', plural: 'Pilihan' },
          admin: { width: '60%', description: 'Contoh: S, M, L, XL. Kosongkan bila tidak ada pilihan.' },
          fields: [{ name: 'nama', type: 'text', label: 'Pilihan', required: true }],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'stok',
          type: 'number',
          label: 'Stok (opsional)',
          min: 0,
          admin: { width: '33%', description: 'Isi 0 bila habis. Kosongkan bila tidak dibatasi.' },
        },
        {
          name: 'tampil',
          type: 'checkbox',
          label: 'Tampil di website',
          defaultValue: true,
          admin: { width: '33%' },
        },
        {
          name: 'urutan',
          type: 'number',
          label: 'Urutan',
          admin: { width: '33%', description: 'Angka kecil tampil lebih dulu.' },
        },
      ],
    },
  ],
}
