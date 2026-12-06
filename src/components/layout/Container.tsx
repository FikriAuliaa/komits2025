import type { ReactNode } from 'react'

/** Kontainer 1140 px + padding samping 24 px. */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-situs px-6 ${className}`}>{children}</div>
}
