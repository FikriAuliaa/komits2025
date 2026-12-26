import Link from 'next/link'

import { LaptopHatiKecil } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import type { Laporan, Penerima, RingkasanDana } from '@/payload-types'
import { formatRupiah, poin, tanggalPanjang } from '@/lib/format'
import { linkLaporan } from '@/lib/laporan'


export function LaporanPenerima({
  ringkasan,
  laporan,
  penerima,
  kolom,
}: {
  ringkasan: RingkasanDana
  laporan: Laporan[]
  penerima: Penerima[]
  kolom: { fakultas: boolean; jenisBantuan: boolean }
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
              <strong>{p.nama}</strong>
              {kolom.fakultas && p.fakultas ? ` · ${p.fakultas}` : ''}
              {kolom.jenisBantuan && poin(p.jenisBantuan)[0] && (
                <>
                  <br />
                  <span className="text-[14px] text-[#6B7280]">{poin(p.jenisBantuan)[0]}</span>
                </>
              )}
            </div>
          </div>
        ))}
        <p className="mt-2.5 text-[14px] text-[#6B7280]">Identitas penerima tidak ditampilkan.</p>
        <Link href="/penerima" className="target-sentuh mt-1.5 inline-block py-1 font-semibold">
          Lihat semua ›
        </Link>
      </section>
    </Container>
  )
}
