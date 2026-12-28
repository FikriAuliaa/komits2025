import type { Payload } from 'payload'

import type { Pesanan } from '@/payload-types'

// Laporan pesanan ke Google Sheet lewat Apps Script (docs/laporan-merchandise/Kode.gs).
// Gagal kirim hanya dicatat di log: pesanan tetap tersimpan di admin dan masuk lewat WhatsApp.

const STATUS: Record<Pesanan['status'], string> = { baru: 'Baru', lunas: 'Lunas', selesai: 'Selesai', batal: 'Batal' }

async function urlSheet(payload: Payload) {
  const g = await payload.findGlobal({ slug: 'pengaturan', depth: 0 })
  const url = g.sheetLaporanUrl?.trim()
  return url && url.startsWith('https://script.google.com/') ? url : null
}

async function kirim(payload: Payload, body: Record<string, unknown>) {
  const url = await urlSheet(payload)
  if (!url) return
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    })
    const hasil = (await res.json().catch(() => null)) as { ok?: boolean; galat?: string } | null
    if (!hasil?.ok) payload.logger.warn(`Laporan Sheet gagal (${res.status}): ${hasil?.galat ?? 'jawaban tidak dikenal'}`)
  } catch (err) {
    payload.logger.warn(`Laporan Sheet tidak terkirim: ${(err as Error).message}`)
  }
}

const tanggal = (iso: string) =>
  new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso))

export function kirimKeSheet(payload: Payload, p: Pesanan) {
  const barang = (p.barang ?? [])
    .map((b) => `${b.nama}${b.pilihan ? ` (${b.pilihan})` : ''} x${b.jumlah}`)
    .join('\n')
  return kirim(payload, {
    aksi: 'simpan',
    baris: {
      kode: p.kode,
      tanggal: tanggal(p.createdAt),
      nama: p.nama,
      whatsapp: p.whatsapp,
      pengiriman: p.pengiriman === 'dikirim' ? 'Dikirim' : 'Ambil langsung',
      alamat: p.alamat ?? '',
      barang,
      jumlahBarang: (p.barang ?? []).reduce((s, b) => s + b.jumlah, 0),
      total: p.total,
      status: STATUS[p.status],
      catatan: p.catatan ?? '',
      catatanPanitia: p.catatanPanitia ?? '',
    },
  })
}

export function hapusDariSheet(payload: Payload, kode: string) {
  return kirim(payload, { aksi: 'hapus', kode })
}
