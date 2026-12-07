import type { Metadata } from 'next'

import { metaHalaman } from '@/lib/seo'

import { JENIS_BANTUAN } from '@/collections/PenerimaBantuan'
import { LaptopHati } from '@/components/illustrations'
import { PageStrip } from '@/components/layout/PageStrip'
import { WithSidebar } from '@/components/layout/WithSidebar'
import { TombolGoogleForm } from '@/components/ui/TombolGoogleForm'
import { DonasiBox } from '@/components/widget/DonasiBox'
import { SidebarWidget } from '@/components/widget/SidebarWidget'
import { getPengaturan, getPenerima, getRingkasan } from '@/lib/data'
import { tanggalPanjang, tanggalPendek } from '@/lib/format'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = metaHalaman(
  'Penerima Bantuan',
  'Daftar penerima bantuan KOMITS 2025, ditampilkan dengan izin penerima. Ajukan bantuan lewat Google Form.',
)

const th = 'px-3 py-2.5 font-semibold'
const labelJenis = (v: string) => JENIS_BANTUAN.find((j) => j.value === v)?.label ?? v

export default async function PenerimaPage() {
  const [{ docs }, pengaturan, ringkasan] = await Promise.all([getPenerima(), getPengaturan(), getRingkasan()])

  return (
    <>
      <PageStrip title="Penerima Bantuan" illustration={<LaptopHati />} />
      <WithSidebar
        sidebar={
          <>
            <SidebarWidget title="Ajukan bantuan">
              <div className="px-4 py-3.5 text-[15px]">
                <p>Untuk mahasiswa ITS angkatan 2025. Pengajuan diverifikasi oleh tim verifikasi KOMITS.</p>
                <TombolGoogleForm
                  url={pengaturan.googleFormUrl}
                  className="mt-3 inline-flex min-h-11 items-center rounded-sm px-4 py-2.5 font-semibold no-underline"
                  aktif="bg-biru text-white hover:bg-biru-tua hover:text-white"
                  nonaktif="border-garis text-teks-2"
                />
              </div>
            </SidebarWidget>
            <DonasiBox />
          </>
        }
      >
        <p>Daftar penerima bantuan KOMITS 2025. Nama ditampilkan dengan izin penerima.</p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Tabel penerima bantuan">
          <table className="w-full min-w-[560px] border-collapse text-[15px]">
            <thead>
              <tr className="bg-biru text-left text-white">
                <th className={th}>No</th>
                <th className={th}>Nama</th>
                <th className={th}>Jenis bantuan</th>
                <th className={th}>Tanggal</th>
                <th className={th}>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {docs.length === 0 && (
                <tr className="border-b border-garis-2">
                  <td colSpan={5} className="p-3 text-teks-2">
                    Belum ada data penerima.
                  </td>
                </tr>
              )}
              {docs.map((p, i) => (
                <tr key={p.id} className="border-b border-garis-2">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3 font-semibold">{p.nama}</td>
                  <td className="p-3">{labelJenis(p.jenis)}</td>
                  <td className="p-3 whitespace-nowrap">{tanggalPendek(p.tanggal)}</td>
                  <td className="p-3 text-teks-2">{p.keterangan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[14px] text-teks-2">Update terakhir: {tanggalPanjang(ringkasan.tanggalUpdate)}</p>
      </WithSidebar>
    </>
  )
}
