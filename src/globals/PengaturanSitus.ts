import type { FieldAccess, GlobalConfig } from 'payload'

import { isLoggedIn } from '../access'

const sudahLogin: FieldAccess = ({ req }) => Boolean(req.user)

const validasiWa = (value: unknown) => {
  if (!value) return true
  return /^62\d{8,13}$/.test(String(value))
    ? true
    : 'Format salah. Awali dengan 62 lalu angka saja, contoh: 6281234567890'
}

export const PengaturanSitus: GlobalConfig = {
  slug: 'pengaturan',
  label: 'Pengaturan Situs',
  admin: {
    hideAPIURL: true,
    preview: () => '/#donasi',
    group: 'Pengaturan',
    description: 'Kontak resmi, rekening donasi dan merchandise, QRIS, dan tautan yang tampil di seluruh website.',
  },
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  fields: [
    {
      type: 'group',
      name: 'kontak',
      label: 'Kontak resmi',
      fields: [
        {
          name: 'whatsapp',
          type: 'text',
          label: 'Nomor WhatsApp',
          required: true,
          validate: validasiWa,
          admin: { description: 'Awali dengan 62. Contoh: 6282336121525' },
        },
        { name: 'email', type: 'email', label: 'Email', required: true },
        {
          name: 'instagram',
          type: 'text',
          label: 'Akun Instagram',
          required: true,
          admin: { description: 'Tanpa tanda @. Contoh: komits2025ig' },
        },
      ],
    },
    {
      type: 'group',
      name: 'rekening',
      label: 'Rekening donasi',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'bank',
              type: 'text',
              label: 'Nama bank',
              required: true,
              admin: { width: '30%', description: 'Contoh: BSI' },
            },
            {
              name: 'nomor',
              type: 'text',
              label: 'Nomor rekening',
              required: true,
              admin: { width: '35%', description: 'Angka saja, tanpa spasi.' },
            },
            {
              name: 'atasNama',
              type: 'text',
              label: 'Atas nama',
              required: true,
              admin: { width: '35%' },
            },
          ],
        },
      ],
    },
    {
      name: 'qris',
      type: 'upload',
      relationTo: 'media',
      label: 'Gambar QRIS',
      admin: { description: 'Kosongkan jika belum ada; website menampilkan kotak kosong.' },
    },
    {
      name: 'konfirmasiDonasi',
      type: 'array',
      label: 'Nomor konfirmasi donasi (WhatsApp)',
      labels: { singular: 'Nomor', plural: 'Nomor' },
      admin: { description: 'Orang yang dihubungi donatur setelah transfer.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'nama', type: 'text', label: 'Nama', required: true, admin: { width: '50%' } },
            {
              name: 'whatsapp',
              type: 'text',
              label: 'Nomor WhatsApp',
              required: true,
              validate: validasiWa,
              admin: { width: '50%', description: 'Awali dengan 62.' },
            },
          ],
        },
      ],
    },
    {
      name: 'googleFormUrl',
      type: 'text',
      label: 'Link Google Form pengajuan bantuan',
      admin: { description: 'Salin dari tombol "Kirim" di Google Form. Contoh: https://forms.gle/...' },
      validate: (value: unknown) =>
        !value || /^https?:\/\//.test(String(value)) ? true : 'Link harus diawali https://',
    },
    {
      type: 'group',
      name: 'rekeningMerchandise',
      label: 'Rekening pembayaran merchandise',
      admin: { description: 'Pembeli merchandise transfer ke rekening ini (tanpa QRIS). Kosongkan untuk memakai rekening donasi.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'bank', type: 'text', label: 'Nama bank', admin: { width: '30%', description: 'Contoh: Bank Jago' } },
            { name: 'nomor', type: 'text', label: 'Nomor rekening', admin: { width: '35%', description: 'Angka saja, tanpa spasi.' } },
            { name: 'atasNama', type: 'text', label: 'Atas nama', admin: { width: '35%' } },
          ],
        },
      ],
    },
    {
      name: 'sheetLaporanUrl',
      type: 'text',
      label: 'Link Apps Script laporan merchandise (Google Sheet)',
      // Link ini bisa menulis ke Sheet, jadi tidak ikut terbaca publik.
      access: { read: sudahLogin },
      admin: {
        description:
          'Setiap pesanan merchandise otomatis dicatat ke Google Sheet lewat link ini. Cara membuatnya ada di panduan admin. Diawali https://script.google.com/',
      },
      validate: (value: unknown) =>
        !value || String(value).trim().startsWith('https://script.google.com/')
          ? true
          : 'Link harus diawali https://script.google.com/',
    },
    {
      name: 'waMerchandise',
      type: 'text',
      label: 'Nomor WhatsApp pemesanan merchandise (opsional)',
      admin: { description: 'Awali dengan 62. Kosongkan untuk memakai nomor WhatsApp kontak resmi.' },
      validate: validasiWa,
    },
    {
      name: 'biayaIklan',
      type: 'text',
      label: 'Biaya pasang flyer Usaha OTM per bulan',
      admin: { description: 'Contoh: Rp50.000' },
    },
    {
      name: 'kolomPenerima',
      type: 'group',
      label: 'Kolom yang tampil di daftar Penerima Bantuan',
      admin: {
        description: 'Hilangkan centang untuk menyembunyikan kolom itu dari website. Data tetap tersimpan di admin.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'fakultas', type: 'checkbox', label: 'Fakultas', defaultValue: true, admin: { width: '25%' } },
            { name: 'status', type: 'checkbox', label: 'Status', defaultValue: true, admin: { width: '25%' } },
            { name: 'jenisBantuan', type: 'checkbox', label: 'Jenis bantuan', defaultValue: true, admin: { width: '25%' } },
            { name: 'keterangan', type: 'checkbox', label: 'Keterangan', defaultValue: true, admin: { width: '25%' } },
          ],
        },
      ],
    },
  ],
}
