import type { ServerProps } from 'payload'

import { tanggalPanjang } from '@/lib/format'

type Tugas = { judul: string; ket: string; href: string }

// Ditampilkan di atas daftar koleksi bawaan pada halaman awal admin.
export async function TugasCepat({ payload, user }: ServerProps) {
  const admin = payload.config.routes.admin
  const [pengaturan, beranda, ringkasan, galeri] = await Promise.all([
    payload.findGlobal({ slug: 'pengaturan', depth: 0 }),
    payload.findGlobal({ slug: 'beranda', depth: 0 }),
    payload.findGlobal({ slug: 'ringkasan-dana', depth: 0 }),
    payload.count({ collection: 'galeri' }),
  ])

  const tugas: Tugas[] = [
    { judul: 'Tambah laporan donasi', ket: 'Unggah PDF laporan pemasukan dan pengeluaran.', href: `${admin}/collections/laporan/create` },
    { judul: 'Ubah dana terkumpul', ket: 'Angka di Beranda dan halaman Laporan Donasi.', href: `${admin}/globals/ringkasan-dana` },
    { judul: 'Tambah penerima bantuan', ket: 'Pakai sebutan seperti "Mahasiswa 1", tanpa nama asli.', href: `${admin}/collections/penerima/create` },
    { judul: 'Tambah usaha OTM', ket: 'Nama usaha, nomor WhatsApp, dan flyer.', href: `${admin}/collections/usaha/create` },
    { judul: 'Tambah merchandise', ket: 'Nama, harga, dan foto produk.', href: `${admin}/collections/merchandise/create` },
    { judul: 'Foto galeri kegiatan', ket: 'Halaman Tentang Kami menampilkan 4 foto dengan urutan terkecil.', href: `${admin}/collections/galeri` },
    { judul: 'Rekening, QRIS, dan kontak', ket: 'Juga link Google Form dan biaya pasang flyer.', href: `${admin}/globals/pengaturan` },
  ]

  const kosong: Tugas[] = []
  if (!pengaturan.qris) kosong.push({ judul: 'Gambar QRIS', ket: 'Website menampilkan "QRIS segera tersedia".', href: `${admin}/globals/pengaturan` })
  if (!pengaturan.googleFormUrl) kosong.push({ judul: 'Link Google Form pengajuan bantuan', ket: 'Website menampilkan "Formulir segera dibuka".', href: `${admin}/globals/pengaturan` })
  if (!pengaturan.sheetLaporanUrl) kosong.push({ judul: 'Link laporan Google Sheet merchandise', ket: 'Pesanan tetap tercatat di admin, tapi belum masuk ke Sheet.', href: `${admin}/globals/pengaturan` })
  if (!pengaturan.biayaIklan) kosong.push({ judul: 'Biaya pasang flyer per bulan', ket: 'Halaman Usaha OTM menampilkan "Rp[...]".', href: `${admin}/globals/pengaturan` })
  if (!beranda.fotoUtama) kosong.push({ judul: 'Foto utama Beranda', ket: 'Beranda menampilkan kotak abu "FOTO UTAMA".', href: `${admin}/globals/beranda` })
  if (galeri.totalDocs < 4) kosong.push({ judul: `Foto galeri (${galeri.totalDocs} dari 4)`, ket: 'Slot yang kosong tampil sebagai kotak abu "FOTO".', href: `${admin}/collections/galeri/create` })

  const nama = (user as { nama?: string | null } | undefined)?.nama

  return (
    <div className="komits-dash">
      <div className="komits-dash__kepala">
        <div>
          <h2 className="komits-dash__judul">{nama ? `Halo, ${nama}` : 'Selamat datang'}</h2>
          <p className="komits-dash__sub">
            Dana terkumpul terakhir diperbarui {ringkasan.tanggalUpdate ? tanggalPanjang(ringkasan.tanggalUpdate) : 'belum pernah'}.
          </p>
        </div>
        <a className="komits-dash__lihat" href="/" target="_blank" rel="noopener noreferrer">
          Lihat website
        </a>
      </div>

      <h3 className="komits-dash__label">Pekerjaan rutin</h3>
      <ul className="komits-dash__grid">
        {tugas.map((t) => (
          <li key={t.href}>
            <a className="komits-dash__kartu" href={t.href}>
              <strong>{t.judul}</strong>
              <span>{t.ket}</span>
            </a>
          </li>
        ))}
      </ul>

      <h3 className="komits-dash__label">Belum diisi</h3>
      {kosong.length === 0 ? (
        <p className="komits-dash__lengkap">Semua data utama sudah terisi.</p>
      ) : (
        <ul className="komits-dash__daftar">
          {kosong.map((k) => (
            <li key={k.judul}>
              <a href={k.href}>{k.judul}</a>
              <span>{k.ket}</span>
            </li>
          ))}
        </ul>
      )}

    </div>
  )
}
