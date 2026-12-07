import Link from 'next/link'

import { LaptopHatiKecil } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { JENIS_BANTUAN } from '@/collections/PenerimaBantuan'
import type { Laporan, Penerima, RingkasanDana } from '@/payload-types'
import { formatRupiah, tanggalPanjang, tanggalPendek } from '@/lib/format'
import { linkLaporan } from '@/lib/laporan'

const labelJenis = (v: string) => JENIS_BANTUAN.find((j) => j.value === v)?.label ?? v
const kecilAwal = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

export function LaporanPenerima({
  ringkasan,
  laporan,
  penerima,
}: {
  ringkasan: RingkasanDana
  laporan: Laporan[]
  penerima: Penerima[]
}) {
  return (
    <Container className="flex flex-wrap gap-x-14 gap-y-10 py-14">
      <section className="min-w-0 flex-[1_1_420px]" aria-labelledby="judul-laporan">
        <h2 id="judul-laporan" className="text-[22px] font-bold text-biru">
          Laporan donasi
        </h2>
        <p className="mt-2.5 text-teks-3">Dana terkumpul</p>
        <p className="text-[34px] leading-[1.1] font-bold text-biru">{formatRupiah(ringkasan.danaTerkumpul)}</p>
        <p className="mt-1 text-[14px] text-[#6B7280]">Update terakhir {tanggalPanjang(ringkasan.tanggalUpdate)}</p>
        <ul className="mt-[18px] border-t border-garis-2">
          {laporan.length === 0 && <li className="border-b border-garis-2 py-2.5 text-teks-2">Belum ada laporan.</li>}
          {laporan.map((l) => {
            const f = linkLaporan(l)
            return (
              <li key={l.id} className="flex justify-between gap-3 border-b border-garis-2 py-2.5">
                <span>Laporan {l.periode}</span>
                {f.gabungan ? (
                  <a href={f.gabungan} className="target-sentuh font-semibold whitespace-nowrap" aria-label={`Unduh PDF laporan ${l.periode}`}>
                    Unduh PDF
                  </a>
                ) : (
                  <span className="flex gap-3 whitespace-nowrap">
                    {f.pemasukan && (
                      <a href={f.pemasukan} className="target-sentuh font-semibold">
                        Pemasukan
                      </a>
                    )}
                    {f.pengeluaran && (
                      <a href={f.pengeluaran} className="target-sentuh font-semibold">
                        Pengeluaran
                      </a>
                    )}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
        <Link href="/laporan" className="target-sentuh mt-2.5 inline-block py-1 font-semibold">
          Semua laporan ›
        </Link>
      </section>

      <section className="min-w-0 flex-[1_1_420px]" aria-labelledby="judul-penerima">
        <h2 id="judul-penerima" className="text-[22px] font-bold text-biru">
          Penerima bantuan
        </h2>
        {penerima.length === 0 && <p className="mt-3.5 text-teks-2">Belum ada data penerima.</p>}
        {penerima.map((p, i) => (
          <div
            key={p.id}
            className={`${i === 0 ? 'mt-3.5' : 'mt-3'} flex items-center gap-3.5 rounded-md border border-garis-2 px-4 py-3.5`}
          >
            <LaptopHatiKecil className="w-[52px] flex-none" />
            <div>
              <strong>{p.nama}</strong> · {labelJenis(p.jenis)}
              <br />
              <span className="text-[14px] text-[#6B7280]">
                {tanggalPendek(p.tanggal)}
                {p.keterangan ? ` · ${kecilAwal(p.keterangan)}` : ''}
              </span>
            </div>
          </div>
        ))}
        <p className="mt-2.5 text-[14px] text-[#6B7280]">Nama ditampilkan dengan izin penerima.</p>
        <Link href="/penerima" className="target-sentuh mt-1.5 inline-block py-1 font-semibold">
          Lihat semua ›
        </Link>
      </section>
    </Container>
  )
}
