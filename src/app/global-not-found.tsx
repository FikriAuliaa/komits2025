import type { Metadata } from 'next'

import { sourceSans } from '@/app/fonts/sourceSans'
import { Footer } from '@/components/layout/Footer'
import { HalamanTidakDitemukan } from '@/components/layout/HalamanTidakDitemukan'
import { Header } from '@/components/layout/Header'

import './(frontend)/globals.css'

export const metadata: Metadata = { title: 'Halaman tidak ditemukan · KOMITS 2025' }

// Dipakai untuk alamat yang tidak cocok dengan rute mana pun.
export default function GlobalNotFound() {
  return (
    <html lang="id" className={sourceSans.variable}>
      <body>
        <Header />
        <main id="konten">
          <HalamanTidakDitemukan />
        </main>
        <Footer />
      </body>
    </html>
  )
}
