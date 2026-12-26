import type { Metadata } from 'next'
import Link from 'next/link'

import { metaHalaman } from '@/lib/seo'

import { PapanFormulir } from '@/components/illustrations'
import { PageStrip } from '@/components/layout/PageStrip'
import { WithSidebar } from '@/components/layout/WithSidebar'
import { TombolGoogleForm } from '@/components/ui/TombolGoogleForm'
import { SidebarWidget } from '@/components/widget/SidebarWidget'
import { getPengaturan } from '@/lib/data'
import { formatWa, waLink } from '@/lib/format'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export const metadata: Metadata = metaHalaman(
  'Pengajuan Bantuan',
  'Mahasiswa ITS angkatan 2025 dapat mengajukan bantuan biaya kuliah atau sarana belajar lewat formulir KOMITS 2025.',
)

export default async function PengajuanPage() {
  const { googleFormUrl, kontak } = await getPengaturan()

  return (
    <>
      <PageStrip title="Pengajuan Bantuan" illustration={<PapanFormulir />} />
      <WithSidebar
        sidebar={
          kontak.whatsapp ? (
            <SidebarWidget title="Ada pertanyaan?">
              <p className="px-4 pt-3.5 text-[15px]">Hubungi KOMITS 2025 lewat WhatsApp.</p>
              <a href={waLink(kontak.whatsapp)} className="block px-4 pt-1 pb-3.5 font-semibold">
                {formatWa(kontak.whatsapp)}
              </a>
            </SidebarWidget>
          ) : null
        }
      >
        <h2 className="text-[22px] font-bold text-biru">Butuh bantuan biaya kuliah atau sarana belajar?</h2>
        <p className="mt-2">Untuk mahasiswa ITS angkatan 2025. Pengajuan diverifikasi oleh tim verifikasi KOMITS.</p>

        <ol className="mt-6 list-decimal space-y-2 pl-5">
          <li>Isi formulir pengajuan dengan data yang benar.</li>
          <li>Tim verifikasi KOMITS memeriksa pengajuan Anda.</li>
          <li>
            Hasil verifikasi diumumkan di halaman <Link href="/penerima">Penerima Bantuan</Link> tanpa identitas.
          </li>
        </ol>

        <TombolGoogleForm
          url={googleFormUrl}
          className="mt-7 inline-flex min-h-11 items-center rounded-[4px] px-[22px] py-[13px] font-bold no-underline"
          aktif="bg-biru text-white hover:bg-biru-tua hover:text-white"
          nonaktif="border-garis text-teks-2"
        />
      </WithSidebar>
    </>
  )
}
