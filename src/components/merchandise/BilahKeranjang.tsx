'use client'

import Link from 'next/link'

import { useKeranjang } from './keranjang'

/** Bilah bawah di halaman merchandise selama keranjang berisi barang. */
export function BilahKeranjang() {
  const items = useKeranjang()
  const jumlah = items.reduce((s, x) => s + x.jumlah, 0)
  if (jumlah === 0) return null

  return (
    <>
      {/* Ruang kosong setinggi bilah agar isi paling bawah halaman tidak tertutup. */}
      <div aria-hidden className="h-[72px]" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-garis bg-white pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-situs items-center justify-between gap-4 px-6 py-3">
          <p className="font-semibold" aria-live="polite">
            Keranjang: {jumlah} barang
          </p>
          <Link
            href="/merchandise/keranjang"
            className="flex min-h-11 items-center rounded-sm bg-biru px-5 font-semibold text-white no-underline hover:bg-biru-tua hover:text-white"
          >
            Lihat keranjang
          </Link>
        </div>
      </div>
    </>
  )
}
