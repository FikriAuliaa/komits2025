import Link from 'next/link'
import type { ReactNode } from 'react'

import { Container } from './Container'

/** Strip judul halaman dalam: breadcrumb + H1 di kiri, ilustrasi kecil di kanan. */
export function PageStrip({
  title,
  illustration,
  lebar = false,
  induk,
}: {
  title: string
  illustration: ReactNode
  /** Halaman di atasnya di breadcrumb, mis. Merchandise untuk halaman detail produk. */
  induk?: { href: string; label: string }
  /** Ilustrasi lebih lebar (190 px), mis. tiga figur di Tentang Kami. */
  lebar?: boolean
}) {
  return (
    <section className="bg-biru-muda">
      <Container className="flex items-end justify-between gap-4 pt-6 pb-5">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="text-[14px] text-teks-2">
            <Link href="/" className="target-sentuh">
              Beranda
            </Link>{' '}
            ›{' '}
            {induk && (
              <>
                <Link href={induk.href} className="target-sentuh">
                  {induk.label}
                </Link>{' '}
                ›{' '}
              </>
            )}
            <span aria-current="page">{title}</span>
          </nav>
          <h1 className="mt-1 text-[26px] leading-tight font-bold text-biru sm:text-[30px]">{title}</h1>
        </div>
        <div className={`flex-none ${lebar ? 'w-[108px] sm:w-[190px]' : 'w-[96px] sm:w-[170px]'}`}>{illustration}</div>
      </Container>
    </section>
  )
}
