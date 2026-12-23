const TZ = 'Asia/Jakarta'

/** 4307500 -> "Rp4.307.500" */
export function formatRupiah(n: number | null | undefined) {
  return `Rp${Math.round(n ?? 0).toLocaleString('id-ID')}`
}

/** "7 April 2026" */
export function tanggalPanjang(iso: string | null | undefined) {
  if (!iso) return ''
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: TZ,
  }).format(new Date(iso))
}

/** "7 Apr 2026" */
export function tanggalPendek(iso: string | null | undefined) {
  if (!iso) return ''
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: TZ,
  })
    .format(new Date(iso))
    .replace('.', '')
}

/** "6282336121525" -> "0823-3612-1525" */
export function formatWa(nomor62: string | null | undefined) {
  if (!nomor62) return ''
  const lokal = nomor62.replace(/^62/, '0')
  return lokal.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3')
}

export function waLink(nomor62: string, pesan?: string) {
  return `https://wa.me/${nomor62}${pesan ? `?text=${encodeURIComponent(pesan)}` : ''}`
}

/** Teks banyak baris dari admin menjadi daftar poin; tanda "-" atau "•" di awal baris dibuang. */
export function poin(teks: string | null | undefined) {
  return (teks ?? '')
    .split('\n')
    .map((b) => b.replace(/^[\s\-•·]+/, '').trim())
    .filter(Boolean)
}

export function instagramLink(username: string) {
  return `https://instagram.com/${username.replace(/^@/, '')}`
}
