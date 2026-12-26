import type { Metadata } from 'next'
import Image from 'next/image'

import { metaHalaman } from '@/lib/seo'

import { Kios } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { PageStrip } from '@/components/layout/PageStrip'
import { Placeholder } from '@/components/ui/Placeholder'
import { getMerchandise, getPengaturan } from '@/lib/data'
import { waLink } from '@/lib/format'
import { berkas, pathBerkas } from '@/lib/media'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export const metadata: Metadata = metaHalaman(
  'Merchandise',
  'Merchandise resmi KOMITS 2025. Pesan langsung ke panitia lewat WhatsApp.',
)

export default async function MerchandisePage() {
  const [produk, pengaturan] = await Promise.all([getMerchandise(), getPengaturan()])
  const nomor = pengaturan.waMerchandise || pengaturan.kontak.whatsapp

  return (
    <>
      <PageStrip title="Merchandise" illustration={<Kios />} />
      <Container className="pt-8 pb-14">
        <p>Merchandise resmi KOMITS 2025. Klik tombol &quot;Pesan via WhatsApp&quot; untuk memesan langsung ke panitia.</p>

        <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6">
          {produk.length === 0 && <p className="text-teks-2">Belum ada merchandise. Nantikan segera.</p>}
          {produk.map((m) => {
            const src = pathBerkas(m.foto)
            const foto = berkas(m.foto)
            return (
              <div key={m.id} className="flex flex-col border border-garis">
                {src ? (
                  <span className="relative block aspect-square w-full overflow-hidden bg-garis-2">
                    <Image
                      src={src}
                      alt={foto?.alt || m.nama}
                      fill
                      sizes="(min-width: 1188px) 260px, (min-width: 640px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </span>
                ) : (
                  <Placeholder className="aspect-square w-full">FOTO: {m.nama}</Placeholder>
                )}
                <div className="flex flex-1 flex-col gap-0.5 px-3.5 py-3">
                  <strong>{m.nama}</strong>
                  <span className="text-[18px] font-bold text-biru">{m.harga}</span>
                  {m.deskripsi && <span className="text-[14px] whitespace-pre-line text-teks-2">{m.deskripsi}</span>}
                  {nomor && (
                    <div className="mt-auto pt-2.5">
                    <a
                      href={waLink(nomor, `Halo KOMITS 2025, saya mau pesan merchandise: ${m.nama} (${m.harga}).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-sm bg-[#1A7D50] px-3 py-[7px] text-[14px] font-semibold text-white no-underline hover:bg-[#156a43] hover:text-white desktop:min-h-0"
                    >
                      Pesan via WhatsApp
                    </a>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </>
  )
}
