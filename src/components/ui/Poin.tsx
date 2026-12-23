import { poin } from '@/lib/format'

/** Satu baris tampil sebagai teks biasa, lebih dari satu sebagai daftar berpoin. */
export function Poin({ teks, className = '' }: { teks: string | null | undefined; className?: string }) {
  const daftar = poin(teks)
  if (daftar.length === 0) return <span className={className}>–</span>
  if (daftar.length === 1) return <span className={className}>{daftar[0]}</span>
  return (
    <ul className={`m-0 list-disc space-y-1 pl-4 ${className}`}>
      {daftar.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
  )
}
