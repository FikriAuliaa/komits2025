import type { ReactNode } from 'react'

/** Kotak abu penanda gambar yang belum ada. */
export function Placeholder({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-garis-2 p-2 text-center text-[13px] leading-[1.4] font-semibold text-teks-3 ${className}`}
    >
      <span>{children}</span>
    </div>
  )
}
