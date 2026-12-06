import type { Metadata } from 'next'

export const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'KOMITS 2025 · Kepedulian OTM ITS',
}

/** Metadata halaman: title, description, Open Graph, dan Twitter card. */
export function metaHalaman(title: string, description: string): Metadata {
  const judulLengkap = `${title} · KOMITS 2025`
  return {
    title,
    description,
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: 'KOMITS 2025',
      title: judulLengkap,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title: judulLengkap, description, images: [OG_IMAGE.url] },
  }
}
