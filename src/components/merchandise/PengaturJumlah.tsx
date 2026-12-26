'use client'

const tombol =
  'flex size-11 items-center justify-center border border-garis bg-white text-[20px] leading-none text-teks hover:bg-abu disabled:text-garis desktop:size-9'

/** Tombol − angka + untuk jumlah barang. */
export function PengaturJumlah({
  nilai,
  maks,
  onUbah,
  label,
}: {
  nilai: number
  maks: number
  onUbah: (n: number) => void
  label: string
}) {
  const atur = (n: number) => onUbah(Math.max(1, Math.min(maks, Number.isFinite(n) ? Math.round(n) : 1)))

  return (
    <div className="inline-flex items-stretch" role="group" aria-label={label}>
      <button type="button" className={tombol} onClick={() => atur(nilai - 1)} disabled={nilai <= 1} aria-label="Kurangi">
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={maks}
        value={nilai}
        onChange={(e) => atur(e.target.valueAsNumber)}
        aria-label="Jumlah"
        className="w-14 border-y border-garis text-center text-[16px] tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" className={tombol} onClick={() => atur(nilai + 1)} disabled={nilai >= maks} aria-label="Tambah">
        +
      </button>
    </div>
  )
}
