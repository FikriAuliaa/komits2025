/**
 * Tombol "Isi Google Form". Selama link belum diisi di admin (Pengaturan Situs),
 * yang tampil adalah label nonaktif "Formulir segera dibuka", bukan tombol.
 */
export function TombolGoogleForm({
  url,
  className = '',
  aktif,
  nonaktif,
}: {
  url?: string | null
  /** Bentuk dan ukuran, dipakai di kedua keadaan. */
  className?: string
  /** Warna dan hover saat link tersedia. */
  aktif: string
  /** Warna saat link belum tersedia. */
  nonaktif: string
}) {
  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={`${className} ${aktif}`}>
        Isi Google Form
      </a>
    )
  }
  return (
    <span aria-disabled="true" className={`${className} ${nonaktif} border border-dashed`}>
      Formulir segera dibuka
    </span>
  )
}
