'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Placeholder } from '@/components/ui/Placeholder'
import { formatRupiah, poin } from '@/lib/format'
import { habis, type Produk } from '@/lib/merchandise'

import { MAKS_JUMLAH, tambahKeKeranjang } from './keranjang'
import { PengaturJumlah } from './PengaturJumlah'

const tombolUtama =
  'flex min-h-12 items-center justify-center rounded-sm bg-biru px-6 font-semibold text-white hover:bg-biru-tua disabled:bg-garis disabled:text-teks-3'
const tombolKedua =
  'flex min-h-12 items-center justify-center rounded-sm border border-biru-tua bg-white px-6 font-semibold text-biru-tua hover:bg-biru-muda disabled:border-garis disabled:text-teks-3'

export function DetailProduk({ produk }: { produk: Produk }) {
  const router = useRouter()
  const [aktif, setAktif] = useState(0)
  const [pilihan, setPilihan] = useState(produk.pilihan.length === 1 ? produk.pilihan[0] : '')
  const [jumlah, setJumlah] = useState(1)
  const [galat, setGalat] = useState('')
  const [ditambah, setDitambah] = useState(false)

  const kosong = habis(produk)
  const maks = produk.stok ?? MAKS_JUMLAH
  const foto = produk.foto[aktif]
  const butuhPilihan = produk.pilihan.length > 0

  function masukkan() {
    if (butuhPilihan && !pilihan) {
      setGalat(`Pilih ${produk.namaPilihan.toLowerCase()} dulu.`)
      return false
    }
    setGalat('')
    tambahKeKeranjang(produk.id, pilihan, jumlah, maks)
    return true
  }

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10">
      <div>
        <div className="relative aspect-square w-full overflow-hidden border border-garis bg-garis-2">
          {foto ? (
            <Image src={foto.src} alt={foto.alt} fill sizes="(min-width: 768px) 540px, 100vw" className="object-cover" priority />
          ) : (
            <Placeholder className="h-full w-full">FOTO: {produk.nama}</Placeholder>
          )}
        </div>
        {produk.foto.length > 1 && (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Foto produk">
            {produk.foto.map((f, i) => (
              <li key={f.src}>
                <button
                  type="button"
                  onClick={() => setAktif(i)}
                  aria-label={`Foto ${i + 1}`}
                  aria-pressed={i === aktif}
                  className={`relative block size-16 overflow-hidden border-2 bg-garis-2 ${i === aktif ? 'border-biru' : 'border-transparent hover:border-garis'}`}
                >
                  <Image src={f.src} alt="" fill sizes="64px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <p className="text-[28px] font-bold text-biru-tua tabular-nums">{formatRupiah(produk.harga)}</p>
        {produk.stok !== null && (
          <p className={`mt-1 text-[15px] ${kosong ? 'font-semibold text-[#B42318]' : 'text-teks-2'}`}>
            {kosong ? 'Stok habis' : `Stok: ${produk.stok}`}
          </p>
        )}

        {butuhPilihan && (
          <fieldset className="mt-6">
            <legend className="font-semibold">{produk.namaPilihan}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {produk.pilihan.map((p) => (
                <label
                  key={p}
                  className={`flex min-h-11 min-w-11 items-center justify-center rounded-sm border px-4 text-[15px] has-focus-visible:outline-3 has-focus-visible:outline-kuning ${
                    pilihan === p ? 'border-biru bg-biru-muda font-semibold text-biru-tua' : 'border-garis bg-white hover:border-biru'
                  }`}
                >
                  <input
                    type="radio"
                    name="pilihan"
                    value={p}
                    checked={pilihan === p}
                    onChange={() => {
                      setPilihan(p)
                      setGalat('')
                    }}
                    className="sr-only"
                  />
                  {p}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {!kosong && (
          <div className="mt-6">
            <p className="font-semibold">Jumlah</p>
            <div className="mt-2">
              <PengaturJumlah nilai={jumlah} maks={maks} onUbah={setJumlah} label="Jumlah barang" />
            </div>
          </div>
        )}

        {galat && (
          <p role="alert" className="mt-4 font-semibold text-[#B42318]">
            {galat}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className={tombolKedua}
            disabled={kosong}
            onClick={() => {
              if (masukkan()) setDitambah(true)
            }}
          >
            Tambah ke keranjang
          </button>
          <button
            type="button"
            className={tombolUtama}
            disabled={kosong}
            onClick={() => {
              if (masukkan()) router.push('/merchandise/keranjang')
            }}
          >
            Beli sekarang
          </button>
        </div>

        {ditambah && (
          <p role="status" className="mt-4 border border-garis bg-abu px-4 py-3">
            Ditambahkan ke keranjang.{' '}
            <Link href="/merchandise/keranjang" className="font-semibold">
              Lihat keranjang
            </Link>{' '}
            atau{' '}
            <Link href="/merchandise" className="font-semibold">
              lanjut belanja
            </Link>
            .
          </p>
        )}

        {produk.deskripsi && (
          <section className="mt-8" aria-labelledby="judul-deskripsi">
            <h3 id="judul-deskripsi" className="border-b border-garis pb-2 text-[18px] font-bold text-biru">
              Deskripsi
            </h3>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {poin(produk.deskripsi).map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
