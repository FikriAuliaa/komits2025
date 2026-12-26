import { revalidatePath } from 'next/cache'
import type { CollectionConfig, GlobalConfig } from 'payload'

// Halaman publik disimpan sebagai cache (revalidate = 300). Setiap perubahan di admin
// membuang cache seluruh situs agar editan langsung tampil; situs ini kecil, jadi murah.
function segarkanSitus() {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Dipanggil di luar server Next.js (skrip seed/import): tidak ada cache untuk dibuang.
  }
}

export function denganRevalidasi(c: CollectionConfig): CollectionConfig {
  return {
    ...c,
    hooks: {
      ...c.hooks,
      afterChange: [...(c.hooks?.afterChange ?? []), ({ doc }) => (segarkanSitus(), doc)],
      afterDelete: [...(c.hooks?.afterDelete ?? []), ({ doc }) => (segarkanSitus(), doc)],
    },
  }
}

export function globalDenganRevalidasi(g: GlobalConfig): GlobalConfig {
  return {
    ...g,
    hooks: { ...g.hooks, afterChange: [...(g.hooks?.afterChange ?? []), ({ doc }) => (segarkanSitus(), doc)] },
  }
}
