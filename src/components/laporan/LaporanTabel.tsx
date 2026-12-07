'use client'

import { useMemo, useState } from 'react'

export type BarisLaporan = {
  id: number
  periode: string
  tahun: number
  diunggah: string
  gabungan: string | null
  pemasukan: string | null
  pengeluaran: string | null
}

const th = 'px-3 py-2.5 font-semibold'

export function LaporanTabel({ rows }: { rows: BarisLaporan[] }) {
  const tahunList = useMemo(() => [...new Set(rows.map((r) => r.tahun))].sort((a, b) => b - a), [rows])
  const [tahun, setTahun] = useState<number | undefined>(tahunList[0])
  const tampil = rows.filter((r) => r.tahun === tahun)

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
        <label htmlFor="tahun" className="font-semibold">
          Tahun
        </label>
        <select
          id="tahun"
          value={tahun ?? ''}
          onChange={(e) => setTahun(Number(e.target.value))}
          className="min-h-11 rounded-sm border border-[#C5CCD6] bg-white px-2.5 text-[15px] desktop:min-h-[38px]"
        >
          {tahunList.length === 0 && <option value="">–</option>}
          {tahunList.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Tabel laporan donasi">
        <table className="w-full min-w-[560px] border-collapse text-[15px]">
          <thead>
            <tr className="bg-biru text-left text-white">
              <th className={th}>Periode</th>
              <th className={th}>Pemasukan</th>
              <th className={th}>Pengeluaran</th>
              <th className={th}>Diunggah</th>
            </tr>
          </thead>
          <tbody>
            {tampil.length === 0 && (
              <tr className="border-b border-garis-2">
                <td colSpan={4} className="p-3 text-teks-2">
                  Belum ada laporan.
                </td>
              </tr>
            )}
            {tampil.map((r) => (
              <tr key={r.id} className="border-b border-garis-2">
                <td className="p-3 font-semibold">{r.periode}</td>
                {r.gabungan ? (
                  <td className="p-3" colSpan={2}>
                    <a href={r.gabungan} className="target-sentuh font-semibold" aria-label={`Unduh PDF laporan ${r.periode}`}>
                      Unduh PDF
                    </a>{' '}
                    <span className="text-teks-2">(pemasukan &amp; pengeluaran dalam satu file)</span>
                  </td>
                ) : (
                  <>
                    <td className="p-3">
                      {r.pemasukan ? (
                        <a href={r.pemasukan} className="target-sentuh font-semibold" aria-label={`Unduh PDF pemasukan ${r.periode}`}>
                          Unduh PDF
                        </a>
                      ) : (
                        '–'
                      )}
                    </td>
                    <td className="p-3">
                      {r.pengeluaran ? (
                        <a href={r.pengeluaran} className="target-sentuh font-semibold" aria-label={`Unduh PDF pengeluaran ${r.periode}`}>
                          Unduh PDF
                        </a>
                      ) : (
                        '–'
                      )}
                    </td>
                  </>
                )}
                <td className="p-3 whitespace-nowrap text-teks-2">{r.diunggah}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
