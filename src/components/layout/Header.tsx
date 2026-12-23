'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { Container } from './Container'
import { MENU } from './nav'

export function Header() {
  const pathname = usePathname()
  // Menu mobile terbuka hanya untuk halaman tempat ia dibuka; pindah halaman = tertutup.
  const [bukaDi, setBukaDi] = useState<string | null>(null)
  const buka = bukaDi === pathname

  return (
    <header className="bg-white">
      <Container className="flex items-center gap-[14px] py-3">
        <Link href="/" className="flex items-center gap-3 text-biru no-underline hover:text-biru">
          <Image src="/komits-logo.png" alt="Logo KOMITS 2025" width={52} height={52} priority className="block size-[52px]" />
          <span className="leading-[1.15]">
            <span className="block text-[20px] font-bold">KOMITS 2025</span>
            <span className="text-[14px] text-teks-2">Kepedulian OTM ITS</span>
          </span>
        </Link>
      </Container>

      <nav aria-label="Menu utama" className="bg-biru">
        <Container className="flex flex-wrap items-stretch justify-between">
          <button
            type="button"
            className="my-1 flex min-h-11 items-center gap-2.5 rounded-sm px-2 text-[15px] font-semibold text-white hover:bg-biru-tua active:bg-biru-gelap md:hidden"
            aria-expanded={buka}
            aria-controls="menu-utama"
            onClick={() => setBukaDi(buka ? null : pathname)}
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-[4px]">
              <span className="h-[2px] w-full bg-white" />
              <span className="h-[2px] w-full bg-white" />
              <span className="h-[2px] w-full bg-white" />
            </span>
            Menu
          </button>

          <ul
            id="menu-utama"
            className={`order-3 m-0 w-full list-none p-0 pb-2 md:order-none md:flex md:w-auto md:flex-wrap md:pb-0 ${buka ? 'block' : 'hidden'}`}
          >
            {MENU.map((item) => {
              const aktif = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={aktif ? 'page' : undefined}
                    className={`block px-4 py-[14px] md:px-3 lg:px-4 text-[15px] font-semibold text-white no-underline hover:bg-biru-tua hover:text-white ${
                      aktif ? 'bg-biru-tua shadow-[inset_0_-3px_0_var(--color-kuning)]' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <Link
            href="/donasi"
            className="my-1.5 flex min-h-11 items-center self-center rounded-sm bg-kuning px-[18px] py-2 text-[15px] font-bold text-biru-tua no-underline hover:bg-kuning-tua hover:text-biru-tua desktop:min-h-0"
          >
            Donasi
          </Link>
        </Container>
      </nav>
    </header>
  )
}
