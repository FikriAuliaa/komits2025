// Dijalankan di Dockerfile setelah `next build`.
// Build di CI tidak punya database, jadi halaman ISR yang dibuat saat build berisi data kosong.
// File itu dibuang agar server merender versi asli pada kunjungan pertama, lalu menyimpannya di cache.
import { existsSync, readFileSync, rmSync } from 'node:fs'
import path from 'node:path'

const dir = process.argv[2] ?? '.next/standalone/.next'
const manifest = JSON.parse(readFileSync(path.join(dir, 'prerender-manifest.json'), 'utf8'))
const app = path.join(dir, 'server/app')

let jumlah = 0
for (const [route, info] of Object.entries(manifest.routes)) {
  if (typeof info.initialRevalidateSeconds !== 'number') continue
  const nama = route === '/' ? 'index' : route.slice(1)
  for (const ext of ['.html', '.rsc', '.meta', '.segments']) {
    const f = path.join(app, nama + ext)
    if (existsSync(f)) {
      rmSync(f, { recursive: true, force: true })
      jumlah++
    }
  }
}
console.log(`Halaman ISR hasil build dibuang: ${jumlah} file`)
