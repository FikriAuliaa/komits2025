import type { Metadata } from 'next'

import { metaHalaman } from '@/lib/seo'

import { TigaFigurBintang } from '@/components/illustrations'
import { PageStrip } from '@/components/layout/PageStrip'
import { Galeri } from '@/components/tentang/Galeri'
import { WithSidebar } from '@/components/layout/WithSidebar'
import { DonasiBox } from '@/components/widget/DonasiBox'
import { SidebarWidget } from '@/components/widget/SidebarWidget'
import { getGaleri, getPengaturan, getPengurus, getTentang } from '@/lib/data'
import { formatWa, instagramLink, waLink } from '@/lib/format'

// Halaman jadi disimpan; dibuat ulang tiap 5 menit atau saat admin menyimpan (lib/revalidasi.ts).
export const revalidate = 300

export const metadata: Metadata = metaHalaman(
  'Tentang Kami',
  'Latar belakang, visi, misi, struktur pengurus, galeri kegiatan, dan kontak resmi KOMITS 2025.',
)

const BAGIAN = [
  { id: 'latar', label: 'Latar belakang' },
  { id: 'visi', label: 'Visi dan misi' },
  { id: 'pengurus', label: 'Struktur pengurus' },
  { id: 'galeri', label: 'Galeri kegiatan' },
  { id: 'kontak', label: 'Kontak resmi' },
]

const h2 = 'scroll-mt-4 border-b border-garis pb-2 text-[20px] font-bold text-biru'

export default async function TentangPage() {
  const [tentang, pengurus, { kontak }, galeri] = await Promise.all([
    getTentang(),
    getPengurus(),
    getPengaturan(),
    getGaleri(4),
  ])
  const ig = kontak.instagram.replace(/^@/, '')

  return (
    <>
      <PageStrip title="Tentang Kami" illustration={<TigaFigurBintang />} lebar />
      <WithSidebar
        sidebar={
          <>
            <SidebarWidget title="Di halaman ini" as="nav" aria-label="Di halaman ini">
              {BAGIAN.map((b, i) => (
                <a
                  key={b.id}
                  href={`#${b.id}`}
                  className={`block px-4 py-2.5 no-underline hover:bg-biru-muda ${i < BAGIAN.length - 1 ? 'border-b border-[#EEF0F3]' : ''}`}
                >
                  {b.label}
                </a>
              ))}
            </SidebarWidget>
            <DonasiBox />
          </>
        }
      >
        <h2 id="latar" className={h2}>
          Latar belakang
        </h2>
        <p className="mt-3 whitespace-pre-line">{tentang.latarBelakang}</p>

        <h2 id="visi" className={`mt-8 ${h2}`}>
          Visi dan misi
        </h2>
        <p className="mt-3 bg-abu-2 px-[18px] py-3.5 text-[18px]">
          <strong>Visi:</strong> {tentang.visi}
        </p>
        <p className="mt-4 mb-1 font-bold">Misi:</p>
        <ol className="list-decimal pl-[22px]">
          {tentang.misi?.map((m) => (
            <li key={m.id}>{m.teks}</li>
          ))}
        </ol>

        <h2 id="pengurus" className={`mt-8 ${h2}`}>
          Struktur pengurus
        </h2>
        <div
          className="mt-3 overflow-x-auto"
          tabIndex={0}
          role="region"
          aria-label="Tabel struktur pengurus"
        >
          <table className="w-full min-w-[480px] border-collapse text-[15px]">
            <tbody>
              {pengurus.map((p) => (
                <tr key={p.id} className="border-b border-[#EEF0F3] align-top">
                  <th scope="row" className="w-[36%] bg-abu-2 px-3 py-2.5 text-left font-semibold">
                    {p.jabatan}
                  </th>
                  <td className="px-3 py-2.5 whitespace-pre-line">{p.nama.trim()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Galeri foto={galeri} instagramUrl={instagramLink(ig)} judulCls={h2} />

        <h2 id="kontak" className={`mt-8 ${h2}`}>
          Kontak resmi
        </h2>
        <table className="mt-3 border-collapse text-[15px]">
          <tbody>
            <tr>
              <th scope="row" className="py-3 pr-6 text-left font-semibold desktop:py-1.5">
                WhatsApp
              </th>
              <td>
                <a href={waLink(kontak.whatsapp)} className="target-sentuh">
                  {formatWa(kontak.whatsapp)}
                </a>
              </td>
            </tr>
            <tr>
              <th scope="row" className="py-3 pr-6 text-left font-semibold desktop:py-1.5">
                Email
              </th>
              <td>
                <a href={`mailto:${kontak.email}`} className="target-sentuh">
                  {kontak.email}
                </a>
              </td>
            </tr>
            <tr>
              <th scope="row" className="py-3 pr-6 text-left font-semibold desktop:py-1.5">
                Instagram
              </th>
              <td>
                <a href={instagramLink(ig)} className="target-sentuh">
                  @{ig}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </WithSidebar>
    </>
  )
}
