'use server'

import { headers } from 'next/headers'
import { getPayload } from 'payload'

import config from '@payload-config'

export type InputPesanan = {
  kode: string
  nama: string
  whatsapp: string
  pengiriman: 'dikirim' | 'ambil'
  alamat: string
  catatan: string
  barang: { id: number; pilihan: string; jumlah: number }[]
}

// Batas sederhana per alamat IP agar formulir tidak dipakai untuk membanjiri admin.
const BATAS = 10
const JENDELA_MS = 10 * 60 * 1000
const riwayat = new Map<string, number[]>()

function terlaluSering(ip: string) {
  const kini = Date.now()
  const daftar = (riwayat.get(ip) ?? []).filter((t) => kini - t < JENDELA_MS)
  daftar.push(kini)
  riwayat.set(ip, daftar)
  if (riwayat.size > 5000) riwayat.clear()
  return daftar.length > BATAS
}

const teks = (v: unknown, maks: number) => String(v ?? '').trim().slice(0, maks)

/** Mencatat pesanan untuk admin dan laporan Sheet. Harga dan stok dihitung ulang dari database. */
export async function simpanPesanan(input: InputPesanan): Promise<{ ok: boolean }> {
  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'tanpa-ip'
  if (terlaluSering(ip)) return { ok: false }

  const kode = teks(input.kode, 20)
  const nama = teks(input.nama, 120)
  const whatsapp = teks(input.whatsapp, 30)
  const pengiriman = input.pengiriman === 'ambil' ? 'ambil' : 'dikirim'
  const alamat = pengiriman === 'dikirim' ? teks(input.alamat, 600) : ''
  const catatan = teks(input.catatan, 600)
  if (!/^M-\d{6}-\d{4}$/.test(kode) || !nama || whatsapp.replace(/\D/g, '').length < 9) return { ok: false }
  if (pengiriman === 'dikirim' && !alamat) return { ok: false }
  if (!Array.isArray(input.barang) || input.barang.length === 0 || input.barang.length > 50) return { ok: false }

  const payload = await getPayload({ config })
  const ids = [...new Set(input.barang.map((b) => Number(b.id)).filter(Number.isInteger))]
  const { docs: produk } = await payload.find({
    collection: 'merchandise',
    where: { and: [{ id: { in: ids } }, { tampil: { equals: true } }] },
    limit: ids.length,
    depth: 0,
  })

  const barang = input.barang.flatMap((b) => {
    const p = produk.find((x) => x.id === Number(b.id))
    const jumlah = Math.min(99, Math.max(1, Math.floor(Number(b.jumlah)) || 0))
    if (!p || p.stok === 0) return []
    const pilihanSah = (p.pilihan ?? []).map((x) => x.nama)
    const pilihan = teks(b.pilihan, 60)
    if (pilihanSah.length > 0 && !pilihanSah.includes(pilihan)) return []
    return [{ nama: p.nama, pilihan: pilihanSah.length > 0 ? pilihan : '', jumlah, harga: p.harga ?? 0 }]
  })
  if (barang.length === 0) return { ok: false }

  try {
    await payload.create({
      collection: 'pesanan',
      data: {
        kode,
        status: 'baru',
        nama,
        whatsapp,
        pengiriman,
        alamat,
        catatan,
        barang,
        total: barang.reduce((s, b) => s + b.harga * b.jumlah, 0),
      },
    })
    return { ok: true }
  } catch (err) {
    payload.logger.error(`Pesanan ${kode} gagal disimpan: ${(err as Error).message}`)
    return { ok: false }
  }
}
