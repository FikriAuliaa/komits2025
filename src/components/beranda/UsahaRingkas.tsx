import Image from 'next/image'
import Link from 'next/link'

import { Kios } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { Placeholder } from '@/components/ui/Placeholder'
import type { Usaha } from '@/payload-types'
import { pathBerkas } from '@/lib/media'

export function UsahaRingkas({ usaha }: { usaha: Usaha[] }) {
  return (
    <section className="border-y border-garis-2 bg-abu" aria-labelledby="judul-usaha">
      <Container className="flex flex-wrap items-center gap-x-12 gap-y-8 py-12">
        <div className="min-w-0 flex-[1_1_280px]">
          <Kios className="block w-[170px]" />
          <h2 id="judul-usaha" className="mt-3.5 text-[22px] font-bold text-biru">
            Usaha OTM
          </h2>
          <p className="mt-1.5 text-teks-3">Belanja dari usaha sesama orang tua. Transaksi langsung dengan penjual.</p>
          <Link href="/usaha" className="target-sentuh mt-2 inline-block py-1 font-semibold">
            Lihat semua usaha ›
          </Link>
        </div>
        <div className="grid min-w-0 flex-[2_1_520px] grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-3.5">
          {usaha.map((u) => {
            const src = pathBerkas(Array.isArray(u.flyer) ? u.flyer[0] : null)
            return (
              <Link key={u.id} href="/usaha" className="text-[14px] text-teks no-underline hover:text-biru">
                {src ? (
                  <span className="relative block aspect-[3/4] overflow-hidden rounded-[4px] bg-garis-2">
                    <Image src={src} alt="" fill sizes="(min-width: 1024px) 120px, 45vw" className="object-cover" />
                  </span>
                ) : (
                  <Placeholder className="aspect-[3/4] rounded-[4px] text-[11px]">FLYER</Placeholder>
                )}
                <span className="mt-1.5 block leading-[1.3] font-semibold">{u.nama}</span>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
