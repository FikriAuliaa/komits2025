import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'
import { hapusDariSheet, kirimKeSheet } from '../lib/laporan-sheet'

export const STATUS_PESANAN = [
  { label: 'Baru', value: 'baru' },
  { label: 'Lunas', value: 'lunas' },
  { label: 'Selesai', value: 'selesai' },
  { label: 'Batal', value: 'batal' },
] as const

const bacaSaja = { readOnly: true }

export const Pesanan: CollectionConfig = {
  slug: 'pesanan',
  labels: { singular: 'Pesanan Merchandise', plural: 'Pesanan Merchandise' },
  defaultSort: '-createdAt',
  admin: {
    hideAPIURL: true,
    useAsTitle: 'kode',
    defaultColumns: ['kode', 'nama', 'total', 'status', 'createdAt'],
    group: 'Isi website',
    description:
      'Tercatat otomatis saat pembeli menekan "Kirim pesanan lewat WhatsApp". Cocokkan kode dengan chat WhatsApp, lalu ubah status. Setiap perubahan ikut tercatat di Google Sheet laporan (lihat Pengaturan Situs).',
  },
  access: {
    // Pesanan hanya dibuat dari halaman Keranjang lewat server.
    create: () => false,
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  hooks: {
    afterChange: [
      async ({ doc, req }) => {
        await kirimKeSheet(req.payload, doc)
        return doc
      },
    ],
    afterDelete: [
      async ({ doc, req }) => {
        await hapusDariSheet(req.payload, doc.kode)
        return doc
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'kode', type: 'text', label: 'Kode pesanan', required: true, unique: true, index: true, admin: { ...bacaSaja, width: '40%' } },
        {
          name: 'status',
          type: 'select',
          label: 'Status',
          required: true,
          defaultValue: 'baru',
          options: [...STATUS_PESANAN],
          admin: { width: '30%' },
        },
        { name: 'total', type: 'number', label: 'Total (Rp)', required: true, admin: { ...bacaSaja, width: '30%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'nama', type: 'text', label: 'Nama pembeli', required: true, admin: { ...bacaSaja, width: '50%' } },
        { name: 'whatsapp', type: 'text', label: 'No. WhatsApp', required: true, admin: { ...bacaSaja, width: '50%' } },
      ],
    },
    {
      name: 'pengiriman',
      type: 'select',
      label: 'Pengiriman',
      required: true,
      options: [
        { label: 'Dikirim', value: 'dikirim' },
        { label: 'Ambil langsung', value: 'ambil' },
      ],
      admin: bacaSaja,
    },
    { name: 'alamat', type: 'textarea', label: 'Alamat pengiriman', admin: bacaSaja },
    { name: 'catatan', type: 'textarea', label: 'Catatan pembeli', admin: bacaSaja },
    {
      name: 'barang',
      type: 'array',
      label: 'Barang',
      labels: { singular: 'Barang', plural: 'Barang' },
      admin: bacaSaja,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'nama', type: 'text', label: 'Produk', required: true, admin: { width: '40%' } },
            { name: 'pilihan', type: 'text', label: 'Pilihan', admin: { width: '20%' } },
            { name: 'jumlah', type: 'number', label: 'Jumlah', required: true, admin: { width: '15%' } },
            { name: 'harga', type: 'number', label: 'Harga satuan (Rp)', required: true, admin: { width: '25%' } },
          ],
        },
      ],
    },
    {
      name: 'catatanPanitia',
      type: 'textarea',
      label: 'Catatan panitia',
      admin: { description: 'Mis. ongkos kirim, nomor resi. Ikut tercatat di Google Sheet.' },
    },
  ],
}
