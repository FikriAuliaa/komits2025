import type { GlobalConfig } from 'payload'

import { isLoggedIn } from '../access'

export const TentangKami: GlobalConfig = {
  slug: 'tentang',
  label: 'Tentang Kami',
  admin: {
    hideAPIURL: true,
    preview: () => '/tentang',
    group: 'Halaman',
    description: 'Isi halaman Tentang Kami. Struktur pengurus diatur di menu "Struktur Pengurus".',
  },
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  fields: [
    { name: 'latarBelakang', type: 'textarea', label: 'Latar belakang', required: true },
    { name: 'visi', type: 'textarea', label: 'Visi', required: true },
    {
      name: 'misi',
      type: 'array',
      label: 'Misi',
      labels: { singular: 'Misi', plural: 'Misi' },
      minRows: 1,
      fields: [{ name: 'teks', type: 'text', label: 'Isi misi', required: true }],
    },
  ],
}
