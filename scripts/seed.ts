/**
 * Mengisi CMS dengan data awal dari brief (bagian 5).
 *
 *   npm run seed
 *
 * Aman dijalankan berulang: global ditimpa dengan data awal hanya jika masih kosong,
 * dan collection hanya diisi jika masih kosong.
 * PDF laporan dan flyer usaha diisi oleh `npm run import-legacy`.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

/** Tanggal (YYYY-MM-DD) disimpan pukul 12.00 UTC agar tidak bergeser zona waktu. */
const tgl = (ymd: string) => `${ymd}T12:00:00.000Z`

const payload = await getPayload({ config })

async function isiGlobalJikaKosong(
  slug: 'pengaturan' | 'beranda' | 'tentang' | 'ringkasan-dana',
  cekField: string,
  data: Record<string, unknown>,
) {
  const sekarang = (await payload.findGlobal({ slug, depth: 0 })) as unknown as Record<string, unknown>
  const field = cekField.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], sekarang)
  if (field) {
    payload.logger.info(`Global "${slug}" sudah berisi, dilewati.`)
    return
  }
  await payload.updateGlobal({ slug, data: data as never })
  payload.logger.info(`Global "${slug}" diisi.`)
}

async function isiCollectionJikaKosong(
  collection: 'penerima' | 'usaha' | 'pengurus',
  rows: Record<string, unknown>[],
) {
  const { totalDocs } = await payload.count({ collection, overrideAccess: true })
  if (totalDocs > 0) {
    payload.logger.info(`Collection "${collection}" sudah berisi ${totalDocs} data, dilewati.`)
    return
  }
  for (const data of rows) {
    await payload.create({ collection, data: data as never })
  }
  payload.logger.info(`Collection "${collection}" diisi ${rows.length} data.`)
}

await isiGlobalJikaKosong('pengaturan', 'kontak.whatsapp', {
  kontak: {
    whatsapp: '6282336121525',
    email: 'info@komits2025.org',
    instagram: 'komits2025ig',
  },
  rekening: { bank: 'BSI', nomor: '7358189371', atasNama: 'KOMITS2025' },
  konfirmasiDonasi: [
    { nama: 'Rosdiana', whatsapp: '6282141562029' },
    { nama: 'Meiria', whatsapp: '6287872155641' },
  ],
  // Belum diterima dari klien:
  googleFormUrl: '',
  biayaIklan: '',
})

await isiGlobalJikaKosong('beranda', 'judulHero', {
  judulHero: 'Saling bantu agar mahasiswa ITS 2025 kuliah sampai wisuda.',
  subjudulHero: 'Komunitas orang tua mahasiswa ITS angkatan 2025, didukung resmi IKOMA ITS.',
})

await isiGlobalJikaKosong('tentang', 'latarBelakang', {
  latarBelakang:
    'Mahasiswa baru ITS 2025 berjumlah lebih dari 6.500 orang dari berbagai daerah. Orang tua mereka membentuk grup WhatsApp, dan dari kegiatan sosial di grup itu lahirlah KOMITS 2025, kini dengan lebih dari 1.025 anggota dan dukungan resmi IKOMA ITS.',
  visi: 'Membersamai mahasiswa ITS hingga meraih gelar sarjana, dengan dukungan penuh komunitas orang tua dan IKOMA.',
  misi: [
    { teks: 'Menyediakan bantuan finansial bagi mahasiswa yang membutuhkan.' },
    { teks: 'Mendukung sarana dan prasarana belajar.' },
    { teks: 'Membangun sinergi dengan IKOMA ITS untuk program berkelanjutan.' },
  ],
})

await isiGlobalJikaKosong('ringkasan-dana', 'danaTerkumpul', {
  danaTerkumpul: 4307500,
  tanggalUpdate: tgl('2026-04-07'),
})

await isiCollectionJikaKosong('pengurus', [
  { jabatan: 'Pengawas', nama: 'Dr. Agus Widiarta, S.Sos, M.Si\nHenrikus Andi Budiyanto, S.T., M.M.' },
  { jabatan: 'Ketua Umum', nama: 'Julita Paramitasari' },
  { jabatan: 'Ketua I', nama: 'Ria Asrin' },
  { jabatan: 'Ketua II', nama: 'Erna Rahmawati' },
  { jabatan: 'Sekretaris', nama: 'Pramuri Harumdhani\nMufidah Arliza Q' },
  { jabatan: 'Bendahara', nama: 'Dede Rosdiana\nMeiria Susilawati' },
  {
    jabatan: 'Bidang Sosial dan Operasional',
    nama: 'Dian Yusnita P (koordinator)\nErwin Bayu Aji\nNur Fauziah\nKunto Priyo Jatmiko',
  },
  {
    jabatan: 'Bidang Humas, Teknologi Informasi dan Dana Usaha',
    nama: 'Farah Dwinita (koordinator)\nNasrul Nasihati\nAjeng Sekar Tanjung Sari\nJamilah Zahroh\nFerdinandus Ary Prabowo',
  },
].map((row, i) => ({ ...row, urutan: (i + 1) * 10 })))

await isiCollectionJikaKosong('penerima', [
  {
    nama: 'Novi',
    jenis: 'laptop',
    tanggal: tgl('2025-11-01'),
    keterangan: 'Pinjaman sampai beasiswa cair',
    izinPublikasi: true,
  },
])

await isiCollectionJikaKosong('usaha', [
  // Urutan dibuat dari yang terakhir agar urutan tampil (terbaru dulu) sama dengan mockup.
  {
    nama: 'Warteg Putra Bahari',
    kategori: 'makanan',
    deskripsi: 'Warteg',
    catatan: 'Glagahsari, Yogyakarta',
    whatsapp: '',
  },
  {
    nama: 'Mila Craft',
    kategori: 'rumah',
    deskripsi: 'Sprei',
    catatan: 'Dikirim dari Jombang',
    whatsapp: '6281230040227',
  },
  {
    nama: 'Amaraya',
    kategori: 'fashion',
    deskripsi: 'Busana muslim',
    catatan: 'shopee.co.id/by.amaraya',
    whatsapp: '628122043389',
  },
  {
    nama: 'Dapur Yumei',
    kategori: 'makanan',
    deskripsi: 'Dendeng basah, rendang, ayam bakar',
    catatan: 'Dikirim dari Bogor, Rabu–Jumat',
    whatsapp: '6287872155641',
  },
  {
    nama: 'Juragan Laundry',
    kategori: 'jasa',
    deskripsi: 'Laundry',
    catatan: 'Surabaya (3 lokasi)',
    whatsapp: '6281330726543',
  },
].map((row) => ({ ...row, aktif: true })))

payload.logger.info('Seed selesai.')
process.exit(0)
