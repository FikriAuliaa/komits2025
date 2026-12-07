import Image from 'next/image'

import { Celengan } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { CopyButton } from '@/components/widget/CopyButton'
import type { Pengaturan } from '@/payload-types'
import { formatWa, waLink } from '@/lib/format'
import { pathBerkas } from '@/lib/media'

export function PitaDonasi({ pengaturan }: { pengaturan: Pengaturan }) {
  const { rekening, konfirmasiDonasi, qris } = pengaturan
  const qrisSrc = pathBerkas(qris)

  return (
    <Container className="mt-10">
      <section
        id="donasi"
        aria-labelledby="judul-donasi"
        className="flex scroll-mt-4 flex-wrap items-center gap-x-10 gap-y-7 rounded-md bg-[#FFF6DA] p-6 sm:p-8"
      >
        <Celengan className="w-[130px] flex-none" />
        <div className="min-w-0 flex-[1_1_220px]">
          <h2 id="judul-donasi" className="text-[26px] font-bold text-biru">
            Donasi
          </h2>
          <p className="mt-1.5">
            {qrisSrc ? 'Scan QRIS, atau transfer ke' : 'Transfer ke'}{' '}
            <strong>
              {rekening.bank} {rekening.nomor}
            </strong>{' '}
            a.n. {rekening.atasNama}.
          </p>
          <CopyButton
            text={rekening.nomor}
            label="Salin nomor rekening"
            className="mt-2.5 min-h-11 rounded-[4px] border-[1.5px] border-biru bg-transparent px-3.5 text-[15px] font-semibold text-biru hover:bg-white desktop:min-h-[38px]"
          />
        </div>
        {qrisSrc ? (
          <Image
            src={qrisSrc}
            alt={`QRIS ${rekening.atasNama}`}
            width={132}
            height={132}
            className="size-[132px] flex-none border border-[#E8D9A8] bg-white object-contain"
          />
        ) : (
          <div className="flex size-[132px] flex-none items-center justify-center border border-[#E8D9A8] bg-white p-2 text-center text-[11px] leading-[1.3] font-semibold text-teks-3">
            QRIS segera tersedia
          </div>
        )}
        {konfirmasiDonasi && konfirmasiDonasi.length > 0 && (
          <div className="flex-[0_1_240px]">
            <p className="mb-1.5 font-bold">Konfirmasi via WhatsApp</p>
            {konfirmasiDonasi.map((k, i) => (
              <a
                key={k.id ?? k.whatsapp}
                href={waLink(k.whatsapp)}
                className={`block py-2.5 no-underline desktop:py-1.5 ${i < konfirmasiDonasi.length - 1 ? 'border-b border-[#EBDDB0]' : ''}`}
              >
                {k.nama} · {formatWa(k.whatsapp)}
              </a>
            ))}
          </div>
        )}
      </section>
    </Container>
  )
}
