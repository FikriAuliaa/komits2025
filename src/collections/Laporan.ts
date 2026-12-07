import type { CollectionConfig } from 'payload'

import { isLoggedIn } from '../access'

export const Laporan: CollectionConfig = {
  slug: 'laporan',
  labels: { singular: 'Laporan', plural: 'Laporan Donasi' },
  defaultSort: '-tanggalUnggah',
  admin: {
    hideAPIURL: true,
    preview: () => '/laporan',
    useAsTitle: 'periode',
    defaultColumns: ['periode', 'tahun', 'tanggalUnggah'],
    group: 'Isi website',
    description: 'Laporan pemasukan dan pengeluaran donasi (PDF) per periode.',
  },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    {
      name: 'periode',
      type: 'text',
      label: 'Periode',
      required: true,
      admin: { description: 'Contoh: Maret 2026' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'tahun',
          type: 'number',
          label: 'Tahun',
          required: true,
          min: 2025,
          max: 2100,
          defaultValue: () => new Date().getFullYear(),
          admin: { description: 'Untuk pilihan tahun di halaman Laporan.', width: '50%' },
        },
        {
          name: 'tanggalUnggah',
          type: 'date',
          label: 'Tanggal unggah',
          required: true,
          defaultValue: () => new Date().toISOString(),
          admin: {
            width: '50%',
            date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' },
          },
        },
      ],
    },
    {
      name: 'filePemasukan',
      type: 'upload',
      relationTo: 'dokumen',
      label: 'File pemasukan (PDF)',
    },
    {
      name: 'filePengeluaran',
      type: 'upload',
      relationTo: 'dokumen',
      label: 'File pengeluaran (PDF)',
    },
    {
      name: 'fileGabungan',
      type: 'upload',
      relationTo: 'dokumen',
      label: 'File gabungan (PDF, opsional)',
      admin: {
        description:
          'Isi ini hanya jika pemasukan dan pengeluaran ada dalam SATU file (laporan lama).',
      },
      validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) => {
        const adaGabungan = Boolean(value)
        const adaKeduanya = Boolean(siblingData?.filePemasukan && siblingData?.filePengeluaran)
        if (adaGabungan || adaKeduanya) return true
        return 'Unggah file pemasukan DAN file pengeluaran, atau satu file gabungan.'
      },
    },
  ],
}
