'use client'

import { useEffect } from 'react'

import { sourceSans } from '@/app/fonts/sourceSans'
import { HalamanGagal } from '@/components/layout/HalamanGagal'
import { Header } from '@/components/layout/Header'

import './(frontend)/globals.css'

// Menggantikan layout utama bila layout ikut gagal (mis. database tidak bisa dihubungi), jadi tanpa Footer.
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="id" className={sourceSans.variable}>
      <body>
        <title>Halaman gagal dimuat · KOMITS 2025</title>
        <Header />
        <main id="konten">
          <HalamanGagal retry={retry} />
        </main>
      </body>
    </html>
  )
}
