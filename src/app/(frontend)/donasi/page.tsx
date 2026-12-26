import type { Metadata } from 'next'
import Link from 'next/link'

import { metaHalaman } from '@/lib/seo'

import { Celengan } from '@/components/illustrations'
import { PageStrip } from '@/components/layout/PageStrip'
import { WithSidebar } from '@/components/layout/WithSidebar'
import { InfoPembayaran } from '@/components/widget/InfoPembayaran'
import { SidebarWidget } from '@/components/widget/SidebarWidget'
import { getPengaturan, getPenerima, getRingkasan } from '@/lib/data'
import { formatRupiah, formatWa, tanggalPanjang, waLink } from '@/lib/format'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export const metadata: Metadata = metaHalaman(
  'Donasi',
  'Donasi untuk mahasiswa ITS 2025 lewat QRIS atau transfer bank. Penggunaan dana dilaporkan setiap bulan.',
)

const h2 = 'border-b border-garis pb-2 text-[20px] font-bold text-biru'

export default async function DonasiPage() {
  const [pengaturan, ringkasan, penerima] = await Promise.all([getPengaturan(), getRingkasan(), getPenerima(1)])
  const { konfirmasiDonasi } = pengaturan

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

        <InfoPembayaran rekening={pengaturan.rekening} qris={pengaturan.qris} />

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
