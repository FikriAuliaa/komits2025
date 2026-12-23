'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { Placeholder } from '@/components/ui/Placeholder'

export type Flyer = { src: string; alt: string; width: number; height: number }
export type ItemUsaha = {
  id: number
  nama: string
  kategori: string
  deskripsi?: string | null
  catatan?: string | null
  wa?: string | null
  flyers: Flyer[]
}

const tombolDialog =
  'min-h-11 cursor-pointer rounded-sm border border-white bg-transparent px-[18px] text-[15px] font-semibold text-white hover:bg-white/10'

export function UsahaGrid({
  items,
  kategori,
}: {
  items: ItemUsaha[]
  kategori: { label: string; value: string }[]
}) {
  const [kat, setKat] = useState('semua')
  const [zoom, setZoom] = useState<{ item: ItemUsaha; idx: number } | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const tutupRef = useRef<HTMLButtonElement>(null)

  const tampil = items.filter((u) => kat === 'semua' || u.kategori === kat)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (zoom && !d.open) {
      d.showModal()
      tutupRef.current?.focus()
      document.body.style.overflow = 'hidden'
    }
    if (!zoom && d.open) d.close()
  }, [zoom])

  const tutup = () => {
    document.body.style.overflow = ''
    setZoom(null)
  }

  const flyer = zoom ? zoom.item.flyers[zoom.idx] : null
  const jumlah = zoom?.item.flyers.length ?? 0

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p>Flyer usaha orang tua dan mahasiswa. Klik flyer untuk memperbesar. Klik tombol &quot;Hubungi via WhatsApp&quot; untuk bertransaksi langsung dengan penjual.</p>
        <div className="flex items-center gap-2.5">
          <label htmlFor="kat" className="font-semibold">
            Kategori
          </label>
          <select
            id="kat"
            value={kat}
            onChange={(e) => setKat(e.target.value)}
            className="min-h-11 rounded-sm border border-[#C5CCD6] bg-white px-2.5 text-[15px] desktop:min-h-[38px]"
          >
            <option value="semua">Semua</option>
            {kategori.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6" aria-live="polite">
        {tampil.length === 0 && <p className="text-teks-2">Belum ada usaha di kategori ini.</p>}
        {tampil.map((u) => {
          const pertama = u.flyers[0]
          return (
            <div key={u.id} className="flex flex-col border border-garis">
              <button
                type="button"
                onClick={() => setZoom({ item: u, idx: 0 })}
                aria-label={`Perbesar flyer ${u.nama}`}
                className="block w-full cursor-zoom-in border-0 bg-transparent p-0"
              >
                {pertama ? (
                  <span className="relative block aspect-[3/4] w-full overflow-hidden bg-garis-2">
                    <Image
                      src={pertama.src}
                      alt=""
                      fill
                      sizes="(min-width: 1188px) 210px, (min-width: 640px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </span>
                ) : (
                  <Placeholder className="aspect-[3/4] w-full">FLYER USAHA</Placeholder>
                )}
              </button>
              <div className="flex flex-1 flex-col gap-0.5 px-3.5 py-3">
                <strong>{u.nama}</strong>
                {u.deskripsi && <span className="text-[14px] text-teks-2">{u.deskripsi}</span>}
                {u.catatan && <span className="text-[13px] break-words text-teks-2">{u.catatan}</span>}
                {u.wa && (
                  <a
                    href={`https://wa.me/${u.wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex min-h-11 items-center rounded-sm bg-[#1A7D50] px-3 py-[7px] text-[14px] font-semibold text-white no-underline hover:bg-[#156a43] hover:text-white desktop:min-h-0"
                  >
                    Hubungi via WhatsApp
                  </a>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={zoom ? `Flyer ${zoom.item.nama}` : 'Flyer'}
        onClose={tutup}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-auto max-h-none max-w-none bg-transparent p-6 backdrop:bg-[rgba(15,23,42,0.85)]"
      >
        {zoom && (
          <div className="flex flex-col items-center gap-3.5">
            {flyer ? (
              <Image
                src={flyer.src}
                alt={flyer.alt || `Flyer ${zoom.item.nama}${jumlah > 1 ? ` (${zoom.idx + 1} dari ${jumlah})` : ''}`}
                width={flyer.width}
                height={flyer.height}
                sizes="(min-width: 768px) 720px, 100vw"
                className="h-auto max-h-[min(78vh,720px)] w-auto max-w-[calc(100vw-48px)] object-contain"
              />
            ) : (
              <Placeholder className="aspect-[3/4] h-[min(78vh,720px)] max-w-full">
                FLYER: {zoom.item.nama}
              </Placeholder>
            )}
            <div className="flex flex-wrap justify-center gap-2.5">
              {jumlah > 1 && (
                <button
                  type="button"
                  className={tombolDialog}
                  onClick={() => setZoom({ ...zoom, idx: (zoom.idx - 1 + jumlah) % jumlah })}
                >
                  Sebelumnya
                </button>
              )}
              <button type="button" className={tombolDialog} onClick={() => dialogRef.current?.close()} ref={tutupRef}>
                Tutup
              </button>
              {jumlah > 1 && (
                <button
                  type="button"
                  className={tombolDialog}
                  onClick={() => setZoom({ ...zoom, idx: (zoom.idx + 1) % jumlah })}
                >
                  Berikutnya
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
