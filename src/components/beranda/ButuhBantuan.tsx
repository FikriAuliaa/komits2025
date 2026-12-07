import { PapanFormulir } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'
import { TombolGoogleForm } from '@/components/ui/TombolGoogleForm'

export function ButuhBantuan({ googleFormUrl, instagramUrl, instagram }: { googleFormUrl?: string | null; instagramUrl: string; instagram: string }) {
  return (
    <Container className="py-14">
      <section
        aria-labelledby="judul-butuh"
        className="flex flex-wrap items-center gap-x-8 gap-y-5 rounded-md bg-biru px-6 py-7 text-white sm:px-8"
      >
        <PapanFormulir className="w-[88px] flex-none" />
        <div className="min-w-0 flex-[1_1_300px]">
          <h2 id="judul-butuh" className="text-[24px] font-bold">
            Butuh bantuan biaya kuliah atau sarana belajar?
          </h2>
          <p className="mt-1.5 text-[#D6E0EE]">Untuk mahasiswa ITS 2025. Pengajuan diverifikasi tim KOMITS.</p>
        </div>
        <TombolGoogleForm
          url={googleFormUrl}
          className="rounded-[4px] px-[22px] py-[13px] font-bold no-underline"
          aktif="bg-kuning text-biru-tua hover:bg-[#d9a41a] hover:text-biru-tua"
          nonaktif="border-white/60 text-[#D6E0EE]"
        />
      </section>
      <p className="mt-4 text-[15px] text-teks-3">
        Info lowongan part-time untuk mahasiswa diumumkan di Instagram{' '}
        <a href={instagramUrl} className="font-semibold">
          @{instagram}
        </a>
        .
      </p>
    </Container>
  )
}
