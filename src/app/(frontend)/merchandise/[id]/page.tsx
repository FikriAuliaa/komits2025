import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { metaHalaman } from '@/lib/seo'

import { Kios } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { PageStrip } from '@/components/layout/PageStrip'
import { BilahKeranjang } from '@/components/merchandise/BilahKeranjang'
import { DetailProduk } from '@/components/merchandise/DetailProduk'
import { getMerchandise, getProduk } from '@/lib/data'
import { formatRupiah } from '@/lib/format'
import { keProduk } from '@/lib/merchandise'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

type Props = { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  return (await getMerchandise()).map((m) => ({ id: String(m.id) }))
}

async function ambil(params: Props['params']) {
  const { id } = await params
  const n = Number(id)
  if (!Number.isInteger(n) || n <= 0) return null
  const m = await getProduk(n)
  return m ? keProduk(m) : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await ambil(params)
  if (!p) return metaHalaman('Merchandise', 'Merchandise resmi KOMITS 2025.')
  return metaHalaman(p.nama, `${p.nama}, ${formatRupiah(p.harga)}. Merchandise resmi KOMITS 2025.`)
}

export default async function ProdukPage({ params }: Props) {
  const produk = await ambil(params)
  if (!produk) notFound()

  return (
    <>
      <PageStrip title={produk.nama} illustration={<Kios />} induk={{ href: '/merchandise', label: 'Merchandise' }} />
      <Container className="pt-8 pb-14">
        <DetailProduk produk={produk} />
        <BilahKeranjang />
      </Container>
    </>
  )
}
