// Foto dan PDF semuanya publik; izinkan browser dan CDN menyimpannya 1 jam
// agar server tidak mengirim file yang sama berulang kali saat ramai.
export function cacheBerkas({ headers }: { headers: Headers }) {
  headers.set('Cache-Control', 'public, max-age=3600')
  return headers
}
