'use client'

import Image from 'next/image'
import Link from 'next/link'
import { type FormEvent, type ReactNode, useId, useState } from 'react'

import { Placeholder } from '@/components/ui/Placeholder'
import { formatRupiah, waLink } from '@/lib/format'
import { habis, type Produk } from '@/lib/merchandise'
import { simpanPesanan } from '@/app/(frontend)/merchandise/keranjang/aksi'

import { hapusDariKeranjang, kosongkanKeranjang, MAKS_JUMLAH, ubahJumlah, useKeranjang } from './keranjang'
import { PengaturJumlah } from './PengaturJumlah'

const h2 = 'border-b border-garis pb-2 text-[20px] font-bold text-biru'
const input = 'mt-1 block min-h-11 w-full rounded-sm border border-[#C5CCD6] bg-white px-3 text-[16px]'
const galatCls = 'mt-1 text-[14px] font-semibold text-[#B42318]'

type Rekening = { bank: string; nomor: string; atasNama: string }

/** Kode pendek agar panitia mudah mencocokkan pesanan dengan transfer, mis. M-261226-4821. */
function kodePesanan() {
  const d = new Date()
  const tgl = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return `M-${tgl}-${Math.floor(1000 + Math.random() * 9000)}`
}

export function Checkout({
  produk,
  nomorWa,
  rekening,
  pembayaran,
}: {
  produk: Produk[]
  nomorWa: string
  rekening: Rekening
  pembayaran: ReactNode
}) {
  const id = useId()
  const items = useKeranjang()
  const [kirim, setKirim] = useState<'dikirim' | 'ambil'>('dikirim')
  const [galat, setGalat] = useState<Record<string, string>>({})
  const [terkirim, setTerkirim] = useState<{ kode: string; url: string } | null>(null)

  const baris = items.map((it) => ({ it, p: produk.find((p) => p.id === it.id) }))
  const valid = baris.filter((b): b is { it: typeof b.it; p: Produk } => !!b.p && !habis(b.p))
  const tidakTersedia = baris.filter((b) => !b.p || habis(b.p))
  const total = valid.reduce((s, b) => s + b.p.harga * b.it.jumlah, 0)
  const jumlahBarang = valid.reduce((s, b) => s + b.it.jumlah, 0)

  if (terkirim) {
    return (
      <div className="max-w-[640px]" role="status">
        <h2 className={h2}>Pesanan dibuka di WhatsApp</h2>
        <p className="mt-4">
          Kode pesanan Anda: <strong className="tabular-nums">{terkirim.kode}</strong>. Kirim pesan yang sudah terisi di
          WhatsApp, lalu lampirkan foto bukti transfer di chat yang sama. Panitia akan mengonfirmasi pesanan Anda.
        </p>
        <p className="mt-3">
          WhatsApp tidak terbuka?{' '}
          <a href={terkirim.url} target="_blank" rel="noopener noreferrer" className="font-semibold">
            Buka WhatsApp lagi
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              kosongkanKeranjang()
              setTerkirim(null)
            }}
            className="flex min-h-11 items-center rounded-sm bg-biru px-5 font-semibold text-white hover:bg-biru-tua"
          >
            Selesai, kosongkan keranjang
          </button>
          <button
            type="button"
            onClick={() => setTerkirim(null)}
            className="flex min-h-11 items-center rounded-sm border border-biru-tua bg-white px-5 font-semibold text-biru-tua hover:bg-biru-muda"
          >
            Kembali ke keranjang
          </button>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="border border-garis bg-abu px-6 py-10 text-center">
        <p className="text-[18px] font-semibold">Keranjang masih kosong.</p>
        <Link
          href="/merchandise"
          className="mt-4 inline-flex min-h-11 items-center rounded-sm bg-biru px-5 font-semibold text-white no-underline hover:bg-biru-tua hover:text-white"
        >
          Lihat merchandise
        </Link>
      </div>
    )
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const nama = String(f.get('nama') ?? '').trim()
    const wa = String(f.get('wa') ?? '').trim()
    const alamat = String(f.get('alamat') ?? '').trim()
    const catatan = String(f.get('catatan') ?? '').trim()

    const g: Record<string, string> = {}
    if (!nama) g.nama = 'Isi nama lengkap.'
    if (wa.replace(/\D/g, '').length < 9) g.wa = 'Isi nomor WhatsApp yang aktif, mis. 0812xxxxxxx.'
    if (kirim === 'dikirim' && !alamat) g.alamat = 'Isi alamat pengiriman lengkap.'
    setGalat(g)
    if (Object.keys(g).length > 0) {
      document.getElementById(`${id}-${Object.keys(g)[0]}`)?.focus()
      return
    }

    const kode = kodePesanan()
    const daftar = valid
      .map((b, i) => {
        const pil = b.it.pilihan ? ` (${b.p.namaPilihan}: ${b.it.pilihan})` : ''
        return `${i + 1}. ${b.p.nama}${pil} x${b.it.jumlah} = ${formatRupiah(b.p.harga * b.it.jumlah)}`
      })
      .join('\n')
    const pesan = [
      `Halo KOMITS 2025, saya mau pesan merchandise.`,
      `Kode pesanan: ${kode}`,
      '',
      daftar,
      `Total: ${formatRupiah(total)}${kirim === 'dikirim' ? ' (belum termasuk ongkos kirim)' : ''}`,
      '',
      `Nama: ${nama}`,
      `No. WhatsApp: ${wa}`,
      kirim === 'dikirim' ? `Dikirim ke: ${alamat}` : 'Pengambilan: ambil langsung',
      catatan ? `Catatan: ${catatan}` : '',
      '',
      rekening.nomor ? `Pembayaran lewat transfer ke ${rekening.bank} ${rekening.nomor} a.n. ${rekening.atasNama}.` : '',
      'Bukti transfer saya lampirkan di chat ini.',
    ]
      .filter((b, i, arr) => b !== '' || arr[i - 1] !== '')
      .join('\n')

    const url = waLink(nomorWa, pesan)
    // Tidak ditunggu: WhatsApp harus dibuka langsung dari klik agar tidak diblokir browser.
    simpanPesanan({
      kode,
      nama,
      whatsapp: wa,
      pengiriman: kirim,
      alamat,
      catatan,
      barang: valid.map((b) => ({ id: b.p.id, pilihan: b.it.pilihan, jumlah: b.it.jumlah })),
    }).catch(() => {})
    window.open(url, '_blank', 'noopener,noreferrer')
    setTerkirim({ kode, url })
    window.scrollTo({ top: 0 })
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-10 md:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0">
        <section aria-labelledby={`${id}-judul-pesanan`}>
          <h2 id={`${id}-judul-pesanan`} className={h2}>
            1. Pesanan
          </h2>
          <ul className="divide-y divide-garis-2">
            {valid.map(({ it, p }) => (
              <li key={`${it.id}-${it.pilihan}`} className="flex gap-4 py-4">
                <Link href={`/merchandise/${p.id}`} className="relative block size-20 flex-none overflow-hidden border border-garis bg-garis-2">
                  {p.foto[0] ? (
                    <Image src={p.foto[0].src} alt={p.foto[0].alt} fill sizes="80px" className="object-cover" />
                  ) : (
                    <Placeholder className="h-full w-full text-[11px]">FOTO</Placeholder>
                  )}
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/merchandise/${p.id}`} className="font-semibold text-teks no-underline hover:underline">
                    {p.nama}
                  </Link>
                  {it.pilihan && (
                    <p className="text-[14px] text-teks-2">
                      {p.namaPilihan}: {it.pilihan}
                    </p>
                  )}
                  <p className="text-[14px] text-teks-2 tabular-nums">{formatRupiah(p.harga)} / barang</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <PengaturJumlah
                      nilai={it.jumlah}
                      maks={p.stok ?? MAKS_JUMLAH}
                      onUbah={(n) => ubahJumlah(it.id, it.pilihan, n)}
                      label={`Jumlah ${p.nama}`}
                    />
                    <button
                      type="button"
                      onClick={() => hapusDariKeranjang(it.id, it.pilihan)}
                      className="target-sentuh text-[15px] font-semibold text-biru-tua underline underline-offset-2"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
                <p className="flex-none font-bold tabular-nums">{formatRupiah(p.harga * it.jumlah)}</p>
              </li>
            ))}
          </ul>
          {tidakTersedia.length > 0 && (
            <div className="mt-2 border border-kuning-garis bg-kuning-muda px-4 py-3 text-[15px]">
              <p className="font-semibold">Tidak ikut dipesan karena sudah tidak tersedia:</p>
              <ul className="mt-1">
                {tidakTersedia.map(({ it, p }) => (
                  <li key={`${it.id}-${it.pilihan}`} className="flex items-center justify-between gap-3">
                    <span>{p ? `${p.nama} (stok habis)` : 'Produk yang sudah dihapus'}</span>
                    <button
                      type="button"
                      onClick={() => hapusDariKeranjang(it.id, it.pilihan)}
                      className="target-sentuh font-semibold text-biru-tua underline underline-offset-2"
                    >
                      Hapus
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section aria-labelledby={`${id}-judul-data`} className="mt-10">
          <h2 id={`${id}-judul-data`} className={h2}>
            2. Data pembeli
          </h2>
          <div className="mt-4 grid gap-5">
            <div>
              <label htmlFor={`${id}-nama`} className="font-semibold">
                Nama lengkap
              </label>
              <input
                id={`${id}-nama`}
                name="nama"
                autoComplete="name"
                className={input}
                aria-invalid={!!galat.nama}
                aria-describedby={galat.nama ? `${id}-nama-galat` : undefined}
              />
              {galat.nama && (
                <p id={`${id}-nama-galat`} className={galatCls}>
                  {galat.nama}
                </p>
              )}
            </div>
            <div>
              <label htmlFor={`${id}-wa`} className="font-semibold">
                Nomor WhatsApp
              </label>
              <input
                id={`${id}-wa`}
                name="wa"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="0812xxxxxxx"
                className={input}
                aria-invalid={!!galat.wa}
                aria-describedby={galat.wa ? `${id}-wa-galat` : undefined}
              />
              {galat.wa && (
                <p id={`${id}-wa-galat`} className={galatCls}>
                  {galat.wa}
                </p>
              )}
            </div>
            <fieldset>
              <legend className="font-semibold">Pengiriman</legend>
              <div className="mt-1 grid gap-1">
                <label className="flex min-h-11 items-center gap-3">
                  <input
                    type="radio"
                    name="kirim"
                    checked={kirim === 'dikirim'}
                    onChange={() => setKirim('dikirim')}
                    className="size-5 accent-biru"
                  />
                  Dikirim ke alamat (ongkos kirim dikonfirmasi panitia)
                </label>
                <label className="flex min-h-11 items-center gap-3">
                  <input
                    type="radio"
                    name="kirim"
                    checked={kirim === 'ambil'}
                    onChange={() => setKirim('ambil')}
                    className="size-5 accent-biru"
                  />
                  Ambil langsung (tempat dan waktu dikonfirmasi panitia)
                </label>
              </div>
            </fieldset>
            {kirim === 'dikirim' && (
              <div>
                <label htmlFor={`${id}-alamat`} className="font-semibold">
                  Alamat pengiriman
                </label>
                <textarea
                  id={`${id}-alamat`}
                  name="alamat"
                  rows={3}
                  autoComplete="street-address"
                  placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota, kode pos"
                  className={`${input} py-2`}
                  aria-invalid={!!galat.alamat}
                  aria-describedby={galat.alamat ? `${id}-alamat-galat` : undefined}
                />
                {galat.alamat && (
                  <p id={`${id}-alamat-galat`} className={galatCls}>
                    {galat.alamat}
                  </p>
                )}
              </div>
            )}
            <div>
              <label htmlFor={`${id}-catatan`} className="font-semibold">
                Catatan (opsional)
              </label>
              <textarea id={`${id}-catatan`} name="catatan" rows={2} className={`${input} py-2`} />
            </div>
          </div>
        </section>

        <section aria-labelledby={`${id}-judul-bayar`} className="mt-10">
          <h2 id={`${id}-judul-bayar`} className={h2}>
            3. Pembayaran
          </h2>
          <p className="mt-4">
            Bayar <strong className="tabular-nums">{formatRupiah(total)}</strong> lewat transfer ke rekening di bawah ini.
            {kirim === 'dikirim' && ' Ongkos kirim dibayar setelah dikonfirmasi panitia.'} Simpan bukti transfernya untuk
            dikirim bersama pesanan.
          </p>
          {pembayaran}
        </section>
      </div>

      <aside className="md:sticky md:top-6 md:self-start">
        <div className="border border-garis bg-abu p-5">
          <h2 className="text-[18px] font-bold text-biru">Ringkasan</h2>
          <dl className="mt-3 text-[15px]">
            <div className="flex justify-between gap-3 py-1">
              <dt className="text-teks-2">Jumlah barang</dt>
              <dd className="tabular-nums">{jumlahBarang}</dd>
            </div>
            <div className="flex justify-between gap-3 py-1">
              <dt className="text-teks-2">Ongkos kirim</dt>
              <dd>{kirim === 'dikirim' ? 'Dikonfirmasi panitia' : '-'}</dd>
            </div>
            <div className="mt-2 flex justify-between gap-3 border-t border-garis pt-3">
              <dt className="font-semibold">Total</dt>
              <dd className="text-[22px] font-bold text-biru-tua tabular-nums">{formatRupiah(total)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            disabled={valid.length === 0}
            className="mt-4 flex min-h-12 w-full items-center justify-center rounded-sm bg-[#1A7D50] px-4 font-semibold text-white hover:bg-[#156a43] disabled:bg-garis disabled:text-teks-3"
          >
            Kirim pesanan lewat WhatsApp
          </button>
          <p className="mt-3 text-[14px] text-teks-2">
            Pesanan dan bukti transfer dikirim ke WhatsApp panitia. Data pesanan dicatat panitia hanya untuk mengurus pesanan ini.
          </p>
        </div>
      </aside>
    </form>
  )
}
