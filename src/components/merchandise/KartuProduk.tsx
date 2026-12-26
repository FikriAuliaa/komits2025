import Image from 'next/image'
import Link from 'next/link'

import { Placeholder } from '@/components/ui/Placeholder'
import { formatRupiah } from '@/lib/format'
import { habis, type Produk } from '@/lib/merchandise'

export function KartuProduk({ produk }: { produk: Produk }) {
  const f = produk.foto[0]
  const kosong = habis(produk)

  return (
    <Link
      href={`/merchandise/${produk.id}`}
      className="group flex w-full flex-col border border-garis bg-white text-teks no-underline hover:border-biru hover:text-teks"
    >
      <span className="relative block aspect-square w-full overflow-hidden bg-garis-2">
        {f ? (
          <Image
            src={f.src}
            alt={f.alt}
            fill
            sizes="(min-width: 1188px) 220px, (min-width: 640px) 30vw, 50vw"
            className={`object-cover ${kosong ? 'opacity-60' : ''}`}
          />
        ) : (
          <Placeholder className="h-full w-full">FOTO: {produk.nama}</Placeholder>
        )}
        {kosong && (
          <span className="absolute inset-x-0 bottom-0 bg-teks/80 py-1 text-center text-[13px] font-semibold text-white">
            Stok habis
          </span>
        )}
      </span>
      <span className="flex flex-1 flex-col gap-1 px-3 py-2.5">
        <span className="line-clamp-2 text-[15px] leading-snug group-hover:underline">{produk.nama}</span>
        <span className="mt-auto text-[17px] font-bold text-biru-tua tabular-nums">{formatRupiah(produk.harga)}</span>
        {produk.pilihan.length > 0 && (
          <span className="text-[13px] text-teks-2">
            {produk.pilihan.length} {produk.namaPilihan.toLowerCase()}
          </span>
        )}
      </span>
    </Link>
  )
}
