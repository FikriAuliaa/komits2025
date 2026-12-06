type Berkas = { url?: string | null; alt?: string | null; width?: number | null; height?: number | null }

/** Ambil objek file dari field upload (bisa berupa id angka bila depth 0). */
export function berkas<T extends Berkas>(value: number | T | null | undefined): T | null {
  return value && typeof value === 'object' ? value : null
}

/**
 * URL file sebagai path relatif ("/api/media/file/x.png"), agar next/image
 * memperlakukannya sebagai gambar lokal di domain mana pun.
 */
export function pathBerkas(value: number | Berkas | null | undefined): string | null {
  const b = berkas(value)
  if (!b?.url) return null
  try {
    const u = new URL(b.url, 'http://lokal')
    return u.pathname + u.search
  } catch {
    return b.url
  }
}
