import Image from 'next/image'

import { Container } from '@/components/layout/Container'
import { Placeholder } from '@/components/ui/Placeholder'
import type { Galeri as GaleriDoc } from '@/payload-types'
import { tanggalPanjang } from '@/lib/format'
import { berkas, pathBerkas } from '@/lib/media'

// Posisi 4 foto: besar 2x2, kecil, tinggi 1x2, kecil.
const SLOT = [
  { cls: 'col-span-2 row-span-2', ph: 'FOTO KEGIATAN', cap: '[Nama kegiatan], [tanggal]', capCls: 'text-[14px]', sizes: '(min-width: 1024px) 564px, 100vw' },
  { cls: '', ph: 'FOTO', cap: '[Kegiatan]', capCls: 'text-[13px]', sizes: '(min-width: 1024px) 276px, 50vw' },
  { cls: 'row-span-2', ph: 'FOTO', cap: '[Kegiatan]', capCls: 'text-[13px]', sizes: '(min-width: 1024px) 276px, 50vw' },
  { cls: '', ph: 'FOTO', cap: '[Kegiatan]', capCls: 'text-[13px]', sizes: '(min-width: 1024px) 276px, 50vw' },
]

export function Galeri({ foto, instagramUrl }: { foto: GaleriDoc[]; instagramUrl: string }) {
  return (
    <Container className="pt-2 pb-14">
      <section aria-labelledby="judul-galeri">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="judul-galeri" className="text-[22px] font-bold text-biru">
            Galeri kegiatan
          </h2>
          <a href={instagramUrl} className="target-sentuh font-semibold">
            Lebih banyak di Instagram ›
          </a>
        </div>
        <div className="mt-[18px] grid auto-rows-[120px] grid-cols-2 gap-3 sm:auto-rows-[150px] sm:grid-cols-4">
          {SLOT.map((slot, i) => {
            const g = foto[i]
            const src = g ? pathBerkas(g.foto) : null
            const caption = g ? [g.caption, tanggalPanjang(g.tanggal)].filter(Boolean).join(', ') : slot.cap
            return (
              <figure key={i} className={`flex flex-col ${slot.cls}`}>
                {src ? (
                  <div className="relative flex-1 overflow-hidden rounded-[4px] bg-garis-2">
                    <Image
                      src={src}
                      alt={berkas(g!.foto)?.alt || g!.caption}
                      fill
                      sizes={slot.sizes}
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <Placeholder className="flex-1 rounded-[4px] text-[11px]">{slot.ph}</Placeholder>
                )}
                <figcaption className={`mt-1.5 text-teks-3 ${slot.capCls}`}>{caption}</figcaption>
              </figure>
            )
          })}
        </div>
      </section>
    </Container>
  )
}
