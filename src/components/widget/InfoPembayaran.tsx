import Image from 'next/image'

import { CopyButton } from '@/components/widget/CopyButton'
import type { getPengaturan } from '@/lib/data'
import { berkas, pathBerkas } from '@/lib/media'

const h2 = 'border-b border-garis pb-2 text-[20px] font-bold text-biru'

type Pengaturan = Awaited<ReturnType<typeof getPengaturan>>

/** Tanpa prop qris (checkout Merchandise) hanya rekening yang tampil. */
export function InfoPembayaran({ rekening, qris }: { rekening: Pengaturan['rekening']; qris?: Pengaturan['qris'] }) {
  const pakaiQris = qris !== undefined
  const qrisSrc = pathBerkas(qris)
  const qrisFile = berkas(qris)

  return (
    <>
      {pakaiQris && (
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
      )}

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
    </>
  )
}
