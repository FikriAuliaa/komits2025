import type { Metadata } from 'next'

import { metaHalaman } from '@/lib/seo'

import { Kios } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { PageStrip } from '@/components/layout/PageStrip'
import { Checkout } from '@/components/merchandise/Checkout'
import { InfoPembayaran } from '@/components/widget/InfoPembayaran'
import { getMerchandise, getPengaturan } from '@/lib/data'
import { keProduk } from '@/lib/merchandise'

// Harga dan stok diambil ulang dari sini, bukan dari isi keranjang di browser.
export const revalidate = 300

export const metadata: Metadata = {
  ...metaHalaman('Keranjang', 'Keranjang merchandise KOMITS 2025.'),
  robots: { index: false },
}

export default async function KeranjangPage() {
  const [produk, pengaturan] = await Promise.all([getMerchandise(), getPengaturan()])
  const nomorWa = pengaturan.waMerchandise || pengaturan.kontak.whatsapp

  return (
    <>
      <PageStrip title="Keranjang" illustration={<Kios />} induk={{ href: '/merchandise', label: 'Merchandise' }} />
      <Container className="pt-8 pb-14">
        <Checkout
          produk={produk.map(keProduk)}
          nomorWa={nomorWa}
          rekening={pengaturan.rekeningMerchandise}
          pembayaran={<InfoPembayaran rekening={pengaturan.rekeningMerchandise} />}
        />
      </Container>
    </>
  )
}
