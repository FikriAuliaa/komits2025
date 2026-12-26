'use client'

import { useMemo, useSyncExternalStore } from 'react'

// Keranjang disimpan di browser pengunjung (localStorage), tidak di server.
export type ItemKeranjang = { id: number; pilihan: string; jumlah: number }

const KUNCI = 'komits-keranjang-v1'
const EVENT = 'komits-keranjang'
export const MAKS_JUMLAH = 99

function baca(): string {
  try {
    return localStorage.getItem(KUNCI) ?? '[]'
  } catch {
    return '[]'
  }
}

function tulis(items: ItemKeranjang[]) {
  localStorage.setItem(KUNCI, JSON.stringify(items))
  window.dispatchEvent(new Event(EVENT))
}

function langganan(cb: () => void) {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}

function urai(raw: string): ItemKeranjang[] {
  try {
    const data: unknown = JSON.parse(raw)
    if (!Array.isArray(data)) return []
    return data.filter(
      (x): x is ItemKeranjang =>
        typeof x?.id === 'number' && typeof x?.pilihan === 'string' && Number.isInteger(x?.jumlah) && x.jumlah > 0,
    )
  } catch {
    return []
  }
}

export function useKeranjang() {
  const raw = useSyncExternalStore(langganan, baca, () => '[]')
  return useMemo(() => urai(raw), [raw])
}

const sama = (a: ItemKeranjang, id: number, pilihan: string) => a.id === id && a.pilihan === pilihan

export function tambahKeKeranjang(id: number, pilihan: string, jumlah: number, maks = MAKS_JUMLAH) {
  const items = urai(baca())
  const ada = items.find((x) => sama(x, id, pilihan))
  if (ada) ada.jumlah = Math.min(ada.jumlah + jumlah, maks)
  else items.push({ id, pilihan, jumlah: Math.min(jumlah, maks) })
  tulis(items)
}

export function ubahJumlah(id: number, pilihan: string, jumlah: number) {
  tulis(urai(baca()).map((x) => (sama(x, id, pilihan) ? { ...x, jumlah } : x)))
}

export function hapusDariKeranjang(id: number, pilihan: string) {
  tulis(urai(baca()).filter((x) => !sama(x, id, pilihan)))
}

export function kosongkanKeranjang() {
  tulis([])
}
