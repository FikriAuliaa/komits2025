import { ButuhBantuan } from '@/components/beranda/ButuhBantuan'
import { Galeri } from '@/components/beranda/Galeri'
import { Hero } from '@/components/beranda/Hero'
import { LaporanPenerima } from '@/components/beranda/LaporanPenerima'
import { PitaDonasi } from '@/components/beranda/PitaDonasi'
import { UsahaRingkas } from '@/components/beranda/UsahaRingkas'
import { YangKamiLakukan } from '@/components/beranda/YangKamiLakukan'
import { getBeranda, getGaleri, getLaporan, getPengaturan, getPenerima, getRingkasan, getUsaha } from '@/lib/data'
import { instagramLink } from '@/lib/format'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export default async function BerandaPage() {
  const [beranda, pengaturan, ringkasan, laporan, penerima, galeri, usaha] = await Promise.all([
    getBeranda(),
    getPengaturan(),
    getRingkasan(),
    getLaporan(2),
    getPenerima(3, true),
    getGaleri(4),
    getUsaha(5),
  ])
  const ig = pengaturan.kontak.instagram.replace(/^@/, '')

  return (
    <>
      <Hero data={beranda} />
      <YangKamiLakukan />
      <PitaDonasi pengaturan={pengaturan} />
      <LaporanPenerima ringkasan={ringkasan} laporan={laporan} penerima={penerima.docs} kolom={pengaturan.kolomPenerima} />
      <Galeri foto={galeri} instagramUrl={instagramLink(ig)} />
      <UsahaRingkas usaha={usaha} />
      <ButuhBantuan googleFormUrl={pengaturan.googleFormUrl} instagramUrl={instagramLink(ig)} instagram={ig} />
    </>
  )
}
