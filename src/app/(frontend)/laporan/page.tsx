import type { Metadata } from 'next'

import { metaHalaman } from '@/lib/seo'

import { DokumenGrafik } from '@/components/illustrations'
import { LaporanTabel } from '@/components/laporan/LaporanTabel'
import { PageStrip } from '@/components/layout/PageStrip'
import { WithSidebar } from '@/components/layout/WithSidebar'
import { DonasiBox } from '@/components/widget/DonasiBox'
import { SidebarWidget } from '@/components/widget/SidebarWidget'
import { getLaporan, getPenerima, getRingkasan } from '@/lib/data'
import { formatRupiah, tanggalPanjang, tanggalPendek } from '@/lib/format'
import { linkLaporan } from '@/lib/laporan'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export const metadata: Metadata = metaHalaman(
  'Laporan Donasi',
  'Laporan pemasukan dan pengeluaran donasi KOMITS 2025 dalam format PDF, beserta ringkasan dana terkumpul.',
)

export default async function LaporanPage() {
  const [laporan, ringkasan, penerima] = await Promise.all([getLaporan(), getRingkasan(), getPenerima()])
  const rows = laporan.map((l) => ({
    id: l.id,
    periode: l.periode,
    tahun: l.tahun,
    diunggah: tanggalPendek(l.tanggalUnggah),
    ...linkLaporan(l),
  }))
  const adaGabungan = rows.some((r) => r.gabungan)

  return (
    <>
      <PageStrip title="Laporan Donasi" illustration={<DokumenGrafik />} />
      <WithSidebar
        sidebar={
          <>
            <SidebarWidget title="Ringkasan dana">
              <dl className="px-4 pt-1.5 pb-3.5 text-[15px]">
                <div className="flex justify-between gap-3 border-b border-[#EEF0F3] py-2">
                  <dt className="text-teks-2">Dana terkumpul</dt>
                  <dd className="font-bold">{formatRupiah(ringkasan.danaTerkumpul)}</dd>
                </div>
                <div className="flex justify-between gap-3 py-2">
                  <dt className="text-teks-2">Penerima bantuan</dt>
                  <dd className="font-bold">{penerima.total} orang</dd>
                </div>
              </dl>
            </SidebarWidget>
            <DonasiBox />
          </>
        }
      >
        <p className="border border-kuning-garis bg-kuning-muda px-3.5 py-2.5 text-[15px]">
          <strong>Update terakhir:</strong> {tanggalPanjang(ringkasan.tanggalUpdate)}
        </p>
        <p className="mt-4">Laporan pemasukan dan pengeluaran donasi diunggah setiap bulan dalam format PDF.</p>
        <LaporanTabel rows={rows} />
        {adaGabungan && (
          <p className="mt-3.5 text-[14px] text-teks-2">
            Mulai laporan berikutnya, pemasukan dan pengeluaran diunggah sebagai file terpisah.
          </p>
        )}
      </WithSidebar>
    </>
  )
}
