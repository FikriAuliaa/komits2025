import Image from 'next/image'
import Link from 'next/link'

import { Bintang, Gelombang, Kilau } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { Placeholder } from '@/components/ui/Placeholder'
import type { Beranda } from '@/payload-types'
import { berkas, pathBerkas } from '@/lib/media'

export function Hero({ data }: { data: Beranda }) {
  const foto = berkas(data.fotoUtama)
  const src = pathBerkas(data.fotoUtama)

  return (
    <section className="relative bg-biru-muda">
      <Container className="flex flex-wrap items-center gap-x-12 gap-y-6 pt-12 pb-[72px]">
        <div className="min-w-0 flex-[1_1_440px]">
          <h1 className="text-[clamp(32px,4vw,46px)] leading-[1.15] font-bold text-biru-tua">{data.judulHero}</h1>
          <p className="mt-4 max-w-[500px] text-[18px] text-[#374151]">{data.subjudulHero}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/donasi"
              className="rounded-[4px] bg-kuning px-6 py-[13px] font-bold text-biru-tua no-underline hover:bg-kuning-tua hover:text-biru-tua"
            >
              Donasi sekarang
            </Link>
            <Link
              href="/pengajuan"
              className="rounded-[4px] border-[1.5px] border-biru-tua px-[22px] py-[11.5px] font-bold text-biru-tua no-underline hover:bg-white"
            >
              Ajukan bantuan
            </Link>
          </div>
        </div>
        <div className="relative box-border max-w-[540px] flex-[1_1_380px] pb-[26px] pl-[26px]">
          {src ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-garis-2">
              <Image
                src={src}
                alt={foto?.alt || 'Kegiatan KOMITS 2025'}
                fill
                priority
                sizes="(min-width: 1024px) 514px, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <Placeholder className="aspect-[4/3] rounded-md">FOTO UTAMA: kegiatan KOMITS 2025</Placeholder>
          )}
          <Bintang className="absolute bottom-0 left-0 w-[72px]" />
          <Kilau className="absolute -top-5 -right-[18px] w-14" />
        </div>
      </Container>
      <Gelombang className="absolute -bottom-px left-0 block h-10 w-full" />
    </section>
  )
}
