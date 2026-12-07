import Image from 'next/image'
import Link from 'next/link'
import { connection } from 'next/server'

import { getPengaturan } from '@/lib/data'
import { formatWa, instagramLink, waLink } from '@/lib/format'

import { Container } from './Container'
import { MENU } from './nav'

export async function Footer() {
  // Selalu dirender saat diminta (data kontak dari CMS), tidak saat build.
  await connection()
  const { kontak } = await getPengaturan()
  const linkCls = 'block py-2.5 text-footer-teks no-underline hover:text-white hover:underline desktop:py-0'

  return (
    <footer className="bg-footer text-[15px] leading-[1.6] text-footer-teks">
      <Container className="flex flex-wrap gap-x-12 gap-y-8 py-10">
        <div className="flex-[1.4_1_280px]">
          <div className="flex items-center gap-3">
            <Image src="/komits-logo.png" alt="" width={44} height={44} className="block size-11" />
            <strong className="text-[17px] text-white">KOMITS 2025</strong>
          </div>
          <p className="mt-3">Komunitas Orang Tua Mahasiswa ITS Angkatan 2025. Didukung resmi IKOMA ITS.</p>
        </div>
        <nav aria-label="Tautan" className="flex-[1_1_180px]">
          <p className="mb-2 font-bold text-white">Tautan</p>
          {MENU.slice(1).map((m) => (
            <Link key={m.href} href={m.href} className={linkCls}>
              {m.label}
            </Link>
          ))}
        </nav>
        <div className="flex-[1_1_220px]">
          <p className="mb-2 font-bold text-white">Kontak</p>
          <a href={waLink(kontak.whatsapp)} className={linkCls}>
            WhatsApp {formatWa(kontak.whatsapp)}
          </a>
          <a href={`mailto:${kontak.email}`} className={linkCls}>
            {kontak.email}
          </a>
          <a href={instagramLink(kontak.instagram)} className={linkCls}>
            Instagram @{kontak.instagram.replace(/^@/, '')}
          </a>
        </div>
      </Container>
      <div className="border-t border-[#334155]">
        <Container>
          <p className="py-3.5 text-[13px] text-[#94A3B8]">© 2025–2026 KOMITS 2025</p>
        </Container>
      </div>
    </footer>
  )
}
