import type { Metadata } from 'next'

import { metaHalaman } from '@/lib/seo'

import { STATUS_VERIFIKASI } from '@/collections/PenerimaBantuan'
import { LaptopHati } from '@/components/illustrations'
import { PageStrip } from '@/components/layout/PageStrip'
import { WithSidebar } from '@/components/layout/WithSidebar'
import { Poin } from '@/components/ui/Poin'
import { TombolGoogleForm } from '@/components/ui/TombolGoogleForm'
import { DonasiBox } from '@/components/widget/DonasiBox'
import { SidebarWidget } from '@/components/widget/SidebarWidget'
import { getPengaturan, getPenerima, getRingkasan } from '@/lib/data'
import { tanggalPanjang } from '@/lib/format'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export const metadata: Metadata = metaHalaman(
  'Penerima Bantuan',
  'Daftar pengajuan bantuan KOMITS 2025 dan hasil verifikasinya, tanpa identitas mahasiswa.',
)

const th = 'px-3 py-2.5 font-semibold'
const labelStatus = (v: string) => STATUS_VERIFIKASI.find((s) => s.value === v)?.label ?? v

export default async function PenerimaPage() {
  const [{ docs }, pengaturan, ringkasan] = await Promise.all([getPenerima(), getPengaturan(), getRingkasan()])
  const kolom = pengaturan.kolomPenerima
  const jumlahKolom = 2 + Object.values(kolom).filter(Boolean).length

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
        <p>Daftar pengajuan bantuan KOMITS 2025 dan hasil verifikasinya. Identitas mahasiswa tidak ditampilkan.</p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Tabel penerima bantuan">
          <table className={`w-full border-collapse text-[15px] ${kolom.jenisBantuan || kolom.keterangan ? 'min-w-[720px]' : 'min-w-[480px]'}`}>
            <thead>
              <tr className="bg-biru text-left text-white">
                <th className={th}>No</th>
                <th className={th}>Penerima</th>
                {kolom.fakultas && <th className={th}>Fakultas</th>}
                {kolom.status && <th className={th}>Status</th>}
                {kolom.jenisBantuan && <th className={th}>Jenis bantuan</th>}
                {kolom.keterangan && <th className={th}>Keterangan</th>}
              </tr>
            </thead>
            <tbody>
              {docs.length === 0 && (
                <tr className="border-b border-garis-2">
                  <td colSpan={jumlahKolom} className="p-3 text-teks-2">
                    Belum ada data penerima.
                  </td>
                </tr>
              )}
              {docs.map((p, i) => (
                <tr key={p.id} className="border-b border-garis-2 align-top">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3 font-semibold whitespace-nowrap">{p.nama}</td>
                  {kolom.fakultas && <td className="p-3">{p.fakultas || '–'}</td>}
                  {kolom.status && (
                    <td className={`p-3 whitespace-nowrap ${p.status === 'lolos' ? 'font-semibold' : 'text-teks-2'}`}>
                      {labelStatus(p.status)}
                    </td>
                  )}
                  {kolom.jenisBantuan && (
                    <td className="p-3">
                      <Poin teks={p.jenisBantuan} />
                    </td>
                  )}
                  {kolom.keterangan && (
                    <td className="p-3 text-teks-2">
                      <Poin teks={p.keterangan} />
                    </td>
                  )}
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
