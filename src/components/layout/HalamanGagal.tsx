'use client'

import Link from 'next/link'

import { Container } from './Container'

const tombol =
  'inline-flex min-h-11 items-center rounded-sm px-4 py-2.5 font-semibold no-underline'

export function HalamanGagal({ retry }: { retry: () => void }) {
  return (
    <Container className="py-20">
      <h1 className="text-[30px] font-bold text-biru-tua">Halaman gagal dimuat</h1>
      <p className="mt-2 text-teks-3">
        Ada gangguan di server kami. Tekan Coba lagi, atau buka kembali beberapa menit lagi.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={() => retry()} className={`${tombol} bg-biru text-white hover:bg-biru-tua active:bg-biru-gelap`}>
          Coba lagi
        </button>
        <Link href="/" className={`${tombol} border border-biru-tua text-biru-tua hover:bg-biru-muda hover:text-biru`}>
          Kembali ke Beranda
        </Link>
      </div>
    </Container>
  )
}
