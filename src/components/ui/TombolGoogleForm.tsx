/**
 * Tombol "Isi Google Form". Selama link belum diisi di admin (Pengaturan Situs),
 * tombol tampil tetapi tidak bisa diklik.
 */
export function TombolGoogleForm({ url, className = '' }: { url?: string | null; className?: string }) {
  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
        Isi Google Form
      </a>
    )
  }
  return (
    <span
      role="link"
      aria-disabled="true"
      title="Link Google Form belum tersedia"
      className={`${className} cursor-not-allowed`}
    >
      Isi Google Form
    </span>
  )
}
