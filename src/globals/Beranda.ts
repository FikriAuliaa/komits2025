import type { GlobalConfig } from 'payload'

import { isLoggedIn } from '../access'

export const Beranda: GlobalConfig = {
  slug: 'beranda',
  label: 'Beranda',
  admin: {
    hideAPIURL: true,
    preview: () => '/',
    group: 'Halaman',
    description: 'Bagian paling atas halaman Beranda.',
  },
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  fields: [
    { name: 'judulHero', type: 'text', label: 'Judul utama', required: true },
    { name: 'subjudulHero', type: 'textarea', label: 'Kalimat di bawah judul', required: true },
    {
      name: 'fotoUtama',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto utama',
      admin: { description: 'Foto kegiatan, sebaiknya mendatar (perbandingan 4:3).' },
    },
  ],
}
