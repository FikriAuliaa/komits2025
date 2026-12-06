import Link from 'next/link'

import { Container } from './Container'

export function HalamanTidakDitemukan() {
  return (
    <Container className="py-20">
      <h1 className="text-[30px] font-bold text-biru">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-teks-3">Alamat yang Anda buka tidak ada atau sudah dipindahkan.</p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-sm bg-biru px-4 py-2.5 font-semibold text-white no-underline hover:bg-biru-tua hover:text-white"
      >
        Kembali ke Beranda
      </Link>
    </Container>
  )
}
