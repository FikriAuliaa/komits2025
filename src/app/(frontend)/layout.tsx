import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import React from 'react'

import { Analytics } from '@/components/layout/Analytics'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { sourceSans } from '@/app/fonts/sourceSans'
import { OG_IMAGE } from '@/lib/seo'

import './globals.css'

const DESKRIPSI =
  'Komunitas orang tua mahasiswa ITS angkatan 2025, didukung resmi IKOMA ITS. Informasi donasi, laporan dana, penerima bantuan, dan usaha anggota.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'),
  title: {
    default: 'KOMITS 2025 · Kepedulian OTM ITS',
    template: '%s · KOMITS 2025',
  },
  description: DESKRIPSI,
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'KOMITS 2025',
    title: 'KOMITS 2025 · Kepedulian OTM ITS',
    description: DESKRIPSI,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KOMITS 2025 · Kepedulian OTM ITS',
    description: DESKRIPSI,
    images: [OG_IMAGE.url],
  },
  icons: { icon: '/komits-logo.png', apple: '/komits-logo.png' },
}

export const viewport: Viewport = {
  themeColor: '#003A79',
}

// Alamat lama berbasis hash (situs SPA lama) dialihkan ke halaman baru.
const REDIRECT_HASH = `(function(){var m={'#about':'/tentang','#donate':'/#donasi','#reports':'/laporan','#market':'/usaha','#beneficiaries':'/penerima','#jobs':'/'};var t=m[location.hash];if(location.pathname!=='/'||!t)return;if(t==='/'){history.replaceState(null,'','/')}else{location.replace(t)}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={sourceSans.variable}>
      <body>
        <Script id="redirect-hash" strategy="beforeInteractive">
          {REDIRECT_HASH}
        </Script>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:px-4 focus:py-2"
        >
          Langsung ke konten
        </a>
        <Header />
        <main id="konten">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
