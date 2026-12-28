import Image from 'next/image'

import { Placeholder } from '@/components/ui/Placeholder'
import type { Galeri as GaleriDoc } from '@/payload-types'
import { berkas, pathBerkas } from '@/lib/media'

// Posisi 4 foto: besar 2x2, kecil, tinggi 1x2, kecil.
const SLOT = [
  { cls: 'col-span-2 row-span-2', ph: 'FOTO KEGIATAN', sizes: '(min-width: 1024px) 400px, 100vw' },
  { cls: '', ph: 'FOTO', sizes: '(min-width: 1024px) 200px, 50vw' },
  { cls: 'row-span-2', ph: 'FOTO', sizes: '(min-width: 1024px) 200px, 50vw' },
  { cls: '', ph: 'FOTO', sizes: '(min-width: 1024px) 200px, 50vw' },
]

/** Galeri kegiatan di halaman Tentang Kami; judul mengikuti gaya h2 halaman. */
export function Galeri({
  foto,
  instagramUrl,
  judulCls,
}: {
  foto: GaleriDoc[]
  instagramUrl: string
  judulCls: string
}) {
  return (
    <section aria-labelledby="galeri" className="mt-8">
      <h2 id="galeri" className={judulCls}>
        Galeri kegiatan
      </h2>
      <div className="mt-3 grid auto-rows-[120px] grid-cols-2 gap-3 sm:auto-rows-[150px] sm:grid-cols-4">
        {SLOT.map((slot, i) => {
          const g = foto[i]
          const src = g ? pathBerkas(g.foto) : null
          return (
            <div key={i} className={`flex flex-col ${slot.cls}`}>
              {src ? (
                <div className="relative flex-1 overflow-hidden rounded-[4px] bg-garis-2">
                  <Image
                    src={src}
                    alt={berkas(g!.foto)?.alt || 'Foto kegiatan KOMITS 2025'}
                    fill
                    sizes={slot.sizes}
                    className="object-cover"
                  />
                </div>
              ) : (
                <Placeholder className="flex-1 rounded-[4px] text-[11px]">{slot.ph}</Placeholder>
              )}
            </div>
          )
        })}
      </div>
      <a href={instagramUrl} className="target-sentuh mt-3 inline-block font-semibold">
        Lebih banyak di Instagram ›
      </a>
    </section>
  )
}
