type ItemMenu = { href: string; label: string; anak?: { href: string; label: string }[] }

export const MENU: ItemMenu[] = [
  { href: '/', label: 'Beranda' },
  {
    href: '/tentang',
    label: 'Tentang Kami',
    anak: [
      { href: '/tentang#visi', label: 'Visi dan misi' },
      { href: '/tentang#pengurus', label: 'Struktur pengurus' },
      { href: '/tentang#galeri', label: 'Galeri kegiatan' },
    ],
  },
  { href: '/laporan', label: 'Laporan Donasi' },
  { href: '/penerima', label: 'Penerima Bantuan' },
  { href: '/usaha', label: 'Usaha OTM' },
  { href: '/merchandise', label: 'Merchandise' },
]
