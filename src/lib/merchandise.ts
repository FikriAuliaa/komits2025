import type { Media, Merchandise } from '@/payload-types'

import { berkas, pathBerkas } from './media'

export type FotoProduk = { src: string; alt: string; width: number; height: number }

/** Bentuk produk yang dikirim ke komponen klien (keranjang, detail). */
export type Produk = {
  id: number
  nama: string
  harga: number
  deskripsi: string
  foto: FotoProduk[]
  namaPilihan: string
  pilihan: string[]
  /** null = stok tidak dibatasi */
  stok: number | null
}

function foto(value: number | Media | null | undefined, alt: string): FotoProduk | null {
  const src = pathBerkas(value)
  const f = berkas(value)
  if (!src) return null
  return { src, alt: f?.alt || alt, width: f?.width ?? 800, height: f?.height ?? 800 }
}

export function keProduk(m: Merchandise): Produk {
  const semua = [m.foto, ...(m.fotoLain ?? [])].map((f) => foto(f, m.nama)).filter((f): f is FotoProduk => !!f)
  return {
    id: m.id,
    nama: m.nama,
    harga: m.harga ?? 0,
    deskripsi: m.deskripsi ?? '',
    foto: semua,
    namaPilihan: m.namaPilihan || 'Pilihan',
    pilihan: (m.pilihan ?? []).map((p) => p.nama).filter(Boolean),
    stok: typeof m.stok === 'number' ? m.stok : null,
  }
}

export const habis = (p: Produk) => p.stok === 0
