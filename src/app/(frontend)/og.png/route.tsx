import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

// Gambar preview link (WhatsApp, Facebook, X) untuk semua halaman: /og.png
const size = { width: 1200, height: 630 }

export async function GET() {
  const [logo, regular, bold] = await Promise.all([
    readFile(join(process.cwd(), 'public/komits-logo.png')),
    readFile(join(process.cwd(), 'src/app/fonts/source-sans-3-latin-400-normal.woff')),
    readFile(join(process.cwd(), 'src/app/fonts/source-sans-3-latin-700-normal.woff')),
  ])
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F2F7FC',
          padding: '72px 80px',
          fontFamily: 'Source Sans 3',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={150} height={150} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 72, fontWeight: 700, color: '#003A79' }}>KOMITS 2025</div>
            <div style={{ fontSize: 36, color: '#4B5563' }}>Kepedulian OTM ITS</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 44, fontWeight: 700, color: '#1F2937', lineHeight: 1.25 }}>
            Saling bantu agar mahasiswa ITS 2025 kuliah sampai wisuda.
          </div>
          <div style={{ marginTop: 20, fontSize: 28, color: '#4B5563' }}>
            Komunitas orang tua mahasiswa ITS angkatan 2025, didukung resmi IKOMA ITS.
          </div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 16, background: '#003A79', display: 'flex' }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Source Sans 3', data: regular, weight: 400, style: 'normal' },
        { name: 'Source Sans 3', data: bold, weight: 700, style: 'normal' },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400' },
    },
  )
}
