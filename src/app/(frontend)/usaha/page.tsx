import type { Metadata } from 'next'

import { metaHalaman } from '@/lib/seo'

import { KATEGORI_USAHA } from '@/collections/UsahaOtm'
import { Kios } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { PageStrip } from '@/components/layout/PageStrip'
import { type ItemUsaha, UsahaGrid } from '@/components/usaha/UsahaGrid'
import type { Media } from '@/payload-types'
import { getPengaturan, getUsaha } from '@/lib/data'
import { waLink } from '@/lib/format'
import { pathBerkas } from '@/lib/media'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export const metadata: Metadata = metaHalaman(
  'Usaha OTM',
  'Flyer usaha orang tua dan mahasiswa ITS 2025. Transaksi langsung dengan penjual lewat WhatsApp.',
)

export default async function UsahaPage() {
  const [usaha, pengaturan] = await Promise.all([getUsaha(), getPengaturan()])

  const items: ItemUsaha[] = usaha.map((u) => ({
    id: u.id,
    nama: u.nama,
    kategori: u.kategori,
    deskripsi: u.deskripsi,
    catatan: u.catatan,
    wa: u.whatsapp || null,
    flyers: (u.flyer ?? [])
      .filter((f): f is Media => typeof f === 'object' && f !== null)
      .map((f) => ({
        src: pathBerkas(f) ?? '',
        alt: f.alt ?? '',
        width: f.width ?? 900,
        height: f.height ?? 1200,
      }))
      .filter((f) => f.src),
  }))

  return (
    <>
      <PageStrip title="Usaha OTM" illustration={<Kios />} />
      <Container className="pt-8 pb-14">
        <UsahaGrid items={items} kategori={[...KATEGORI_USAHA]} />
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border border-garis bg-abu-2 px-[18px] py-4">
          <span>
            <strong>Ingin memasang flyer usaha?</strong> Biaya {pengaturan.biayaIklan || 'Rp[...]'} per bulan. Hubungi
            Bidang Dana Usaha.
          </span>
          <a
            href={waLink(pengaturan.kontak.whatsapp)}
            className="inline-flex min-h-11 items-center rounded-sm bg-biru px-4 py-2.5 font-semibold text-white no-underline hover:bg-biru-tua hover:text-white"
          >
            Hubungi kami
          </a>
        </div>
      </Container>
    </>
  )
}
