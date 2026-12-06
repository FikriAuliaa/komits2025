import type { Laporan } from '@/payload-types'

import { pathBerkas } from './media'

/** Link PDF sebuah laporan: satu file gabungan, atau pemasukan + pengeluaran terpisah. */
export function linkLaporan(l: Laporan) {
  return {
    gabungan: pathBerkas(l.fileGabungan),
    pemasukan: pathBerkas(l.filePemasukan),
    pengeluaran: pathBerkas(l.filePengeluaran),
  }
}
