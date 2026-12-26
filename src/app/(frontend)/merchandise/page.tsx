import type { Metadata } from 'next'

import { metaHalaman } from '@/lib/seo'

import { Kios } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { PageStrip } from '@/components/layout/PageStrip'
import { BilahKeranjang } from '@/components/merchandise/BilahKeranjang'
import { KartuProduk } from '@/components/merchandise/KartuProduk'
import { getMerchandise } from '@/lib/data'
import { keProduk } from '@/lib/merchandise'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export const metadata: Metadata = metaHalaman(
  'Merchandise',
  'Merchandise resmi KOMITS 2025. Pilih produk, bayar lewat QRIS atau transfer, lalu kirim pesanan lewat WhatsApp.',
)

export default async function MerchandisePage() {
  const produk = (await getMerchandise()).map(keProduk)

  return (
    <>
      <PageStrip title="Merchandise" illustration={<Kios />} />
      <Container className="pt-8 pb-14">
        <p>
          Merchandise resmi KOMITS 2025. Pilih produk dan jumlahnya, bayar lewat QRIS atau transfer bank, lalu kirim
          pesanan beserta bukti transfer lewat WhatsApp panitia.
        </p>

        {produk.length === 0 ? (
          <p className="mt-6 text-teks-2">Belum ada merchandise. Nantikan segera.</p>
        ) : (
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {produk.map((p) => (
              <li key={p.id} className="flex">
                <KartuProduk produk={p} />
              </li>
            ))}
          </ul>
        )}
        <BilahKeranjang />
      </Container>
    </>
  )
}
