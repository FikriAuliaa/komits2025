import { AmplopKoin, DuaFigurHati, LaptopTopi } from '@/components/illustrations'
import { Container } from '@/components/layout/Container'

const ITEMS = [
  { Ilus: AmplopKoin, judul: 'Bantuan finansial', teks: 'Untuk mahasiswa yang membutuhkan, agar bisa fokus kuliah.' },
  { Ilus: LaptopTopi, judul: 'Sarana belajar', teks: 'Pinjaman laptop dan perlengkapan yang menunjang perkuliahan.' },
  {
    Ilus: DuaFigurHati,
    judul: 'Bersinergi dengan IKOMA',
    teks: 'Bersama Ikatan Orang Tua Mahasiswa ITS untuk program berkelanjutan.',
  },
]

export function YangKamiLakukan() {
  return (
    <Container className="pt-14 pb-6">
      <section>
        <h2 className="text-[26px] font-bold text-biru">Yang kami lakukan</h2>
        <div className="mt-7 flex flex-wrap gap-x-10 gap-y-8">
          {ITEMS.map(({ Ilus, judul, teks }) => (
            <div key={judul} className="flex flex-[1_1_260px] items-start gap-[18px]">
              <Ilus className="w-[110px] flex-none" />
              <div>
                <h3 className="text-[18px] font-bold">{judul}</h3>
                <p className="mt-1 text-teks-3">{teks}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Container>
  )
}
