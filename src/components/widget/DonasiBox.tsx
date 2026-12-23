import Image from 'next/image'

import { getPengaturan } from '@/lib/data'
import { formatWa, waLink } from '@/lib/format'
import { pathBerkas } from '@/lib/media'

import { CopyButton } from './CopyButton'
import { SidebarWidget } from './SidebarWidget'

/** Widget sidebar "Donasi": QRIS, rekening + tombol Salin, daftar konfirmasi WhatsApp. */
export async function DonasiBox() {
  const { rekening, qris, konfirmasiDonasi } = await getPengaturan()
  const qrisSrc = pathBerkas(qris)

  return (
    <SidebarWidget title="Donasi">
      <div className="p-4 text-[15px] leading-normal">
        {qrisSrc ? (
          <Image
            src={qrisSrc}
            alt={`QRIS ${rekening.atasNama}`}
            width={140}
            height={140}
            className="size-[140px] object-contain"
          />
        ) : (
          <div className="flex size-[140px] items-center justify-center bg-garis-2 text-center text-[13px] text-teks-3">
            QRIS segera tersedia
          </div>
        )}
        <p className="mt-3.5 text-teks-2">{qrisSrc ? 'atau transfer ke' : 'Transfer ke'}</p>
        <p className="mt-0.5">
          <strong>{rekening.bank}</strong> a.n. {rekening.atasNama}
        </p>
        <div className="mt-0.5 flex items-center gap-2.5">
          <span className="text-[22px] font-bold text-biru-tua tabular-nums">{rekening.nomor}</span>
          <CopyButton
            text={rekening.nomor}
            label="Salin"
            ariaLabel="Salin nomor rekening"
            className="min-h-11 rounded-sm border border-biru-tua bg-white px-3 text-[14px] font-semibold text-biru-tua hover:bg-biru-muda desktop:min-h-9"
          />
        </div>
        {konfirmasiDonasi && konfirmasiDonasi.length > 0 && (
          <>
            <p className="mt-4 mb-1.5 font-semibold">Konfirmasi transfer (WhatsApp):</p>
            {konfirmasiDonasi.map((k) => (
              <a key={k.id ?? k.whatsapp} href={waLink(k.whatsapp)} className="block border-t border-garis-2 py-2.5 no-underline desktop:py-2">
                {k.nama} · {formatWa(k.whatsapp)}
              </a>
            ))}
          </>
        )}
      </div>
    </SidebarWidget>
  )
}

