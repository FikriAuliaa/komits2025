import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { metaHalaman } from '@/lib/seo'

import { Celengan } from '@/components/illustrations'
import { PageStrip } from '@/components/layout/PageStrip'
import { WithSidebar } from '@/components/layout/WithSidebar'
import { CopyButton } from '@/components/widget/CopyButton'
import { SidebarWidget } from '@/components/widget/SidebarWidget'
import { getPengaturan, getPenerima, getRingkasan } from '@/lib/data'
import { formatRupiah, formatWa, tanggalPanjang, waLink } from '@/lib/format'
import { berkas, pathBerkas } from '@/lib/media'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export const metadata: Metadata = metaHalaman(
  'Donasi',
  'Donasi untuk mahasiswa ITS 2025 lewat QRIS atau transfer bank. Penggunaan dana dilaporkan setiap bulan.',
)

const h2 = 'border-b border-garis pb-2 text-[20px] font-bold text-biru'

export default async function DonasiPage() {
  const [pengaturan, ringkasan, penerima] = await Promise.all([getPengaturan(), getRingkasan(), getPenerima(1)])
  const { rekening, konfirmasiDonasi, qris } = pengaturan
  const qrisSrc = pathBerkas(qris)
  const qrisFile = berkas(qris)

  return (
    <>
      <PageStrip title="Donasi" illustration={<Celengan />} />
      <WithSidebar
        sidebar={
          <SidebarWidget title="Ringkasan dana">
            <dl className="px-4 pt-1.5 text-[15px]">
              <div className="flex justify-between gap-3 border-b border-[#EEF0F3] py-2">
                <dt className="text-teks-2">Dana terkumpul</dt>
                <dd className="font-bold">{formatRupiah(ringkasan.danaTerkumpul)}</dd>
              </div>
              <div className="flex justify-between gap-3 py-2">
                <dt className="text-teks-2">Penerima bantuan</dt>
                <dd className="font-bold">{penerima.total} orang</dd>
              </div>
            </dl>
            <p className="px-4 pb-3.5 text-[14px] text-teks-2">
              Update terakhir {tanggalPanjang(ringkasan.tanggalUpdate)}.{' '}
              <Link href="/laporan" className="target-sentuh font-semibold">
                Lihat laporan ›
              </Link>
            </p>
          </SidebarWidget>
        }
      >
        <p>Donasi dipakai untuk membantu mahasiswa ITS 2025 yang membutuhkan. Pemasukan dan pengeluaran dilaporkan setiap bulan di halaman Laporan Donasi.</p>

        <section aria-labelledby="judul-qris" className="mt-8">
          <h2 id="judul-qris" className={h2}>
            Scan QRIS
          </h2>
          {qrisSrc ? (
            <Image
              src={qrisSrc}
              alt={`QRIS ${rekening.atasNama}`}
              width={qrisFile?.width ?? 360}
              height={qrisFile?.height ?? 360}
              sizes="360px"
              className="mt-4 h-auto w-full max-w-[360px] border border-garis bg-white"
            />
          ) : (
            <div className="mt-4 flex size-[200px] items-center justify-center bg-garis-2 text-center text-[14px] font-semibold text-teks-3">
              QRIS segera tersedia
            </div>
          )}
        </section>

        <section aria-labelledby="judul-transfer" className="mt-8">
          <h2 id="judul-transfer" className={h2}>
            {qrisSrc ? 'Atau transfer bank' : 'Transfer bank'}
          </h2>
          <p className="mt-4">
            <strong>{rekening.bank}</strong> a.n. {rekening.atasNama}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <span className="text-[26px] font-bold text-biru-tua tabular-nums">{rekening.nomor}</span>
            <CopyButton
              text={rekening.nomor}
              label="Salin nomor rekening"
              className="min-h-11 rounded-sm border border-biru-tua bg-white px-3.5 text-[15px] font-semibold text-biru-tua hover:bg-biru-muda desktop:min-h-9"
            />
          </div>
        </section>

        {konfirmasiDonasi.length > 0 && (
          <section aria-labelledby="judul-konfirmasi" className="mt-8">
            <h2 id="judul-konfirmasi" className={h2}>
              Konfirmasi via WhatsApp
            </h2>
            <p className="mt-4 text-teks-2">Setelah transfer, kirim bukti transfer ke salah satu nomor ini.</p>
            <ul className="mt-2 border-t border-garis-2">
              {konfirmasiDonasi.map((k) => (
                <li key={k.id ?? k.whatsapp} className="border-b border-garis-2">
                  <a href={waLink(k.whatsapp)} className="block py-3 no-underline desktop:py-2">
                    {k.nama} · {formatWa(k.whatsapp)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </WithSidebar>
    </>
  )
}
