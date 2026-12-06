import type { ReactNode } from 'react'

import { Container } from './Container'

/** Konten utama + sidebar 320 px. Di layar kecil sidebar turun ke bawah konten. */
export function WithSidebar({ children, sidebar }: { children: ReactNode; sidebar: ReactNode }) {
  return (
    <Container className="grid items-start gap-8 pt-8 pb-14 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0">
        {children}
      </div>
      <aside className="flex flex-col gap-6">{sidebar}</aside>
    </Container>
  )
}
