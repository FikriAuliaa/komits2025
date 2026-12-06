// Ilustrasi garis berbasis figur logo. SVG diambil apa adanya dari docs/komits-brief/mockup-ref.
// Semua dekoratif: aria-hidden.
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = { 'aria-hidden': true, focusable: false } as const

const B = '#003A79' // biru garis
const K = '#E6B120' // kuning
const M = '#D65347' // merah logo
const H = '#24976A' // hijau logo
const PU = '#E3EEF9' // isian biru pucat

/** Amplop + koin Rp (Bantuan finansial) */
export function AmplopKoin(props: P) {
  return (
    <svg {...base} viewBox="0 0 120 100" {...props}>
      <rect x="14" y="34" width="80" height="54" rx="6" fill="#FFFFFF" stroke={B} strokeWidth="3" />
      <path d="M14 40 L54 68 L94 40" fill="none" stroke={B} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="92" cy="30" r="17" fill={K} stroke={B} strokeWidth="3" />
      <path d="M86 24 v12 M86 24 h5 a4 4 0 0 1 0 8 h-5 M91 32 l4 4" fill="none" stroke={B} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/** Laptop + topi wisuda (Sarana belajar) */
export function LaptopTopi(props: P) {
  return (
    <svg {...base} viewBox="0 0 120 100" {...props}>
      <rect x="24" y="22" width="72" height="48" rx="4" fill={PU} stroke={B} strokeWidth="3" />
      <path d="M12 78 H108 L100 88 H20 Z" fill="#FFFFFF" stroke={B} strokeWidth="3" strokeLinejoin="round" />
      <path d="M36 36 h30 M36 46 h44 M36 56 h22" stroke={B} strokeWidth="3" strokeLinecap="round" />
      <path d="M84 6 l18 8 -18 8 -18 -8 Z" fill={K} stroke={B} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}

/** Dua figur bergandengan + hati (Bersinergi dengan IKOMA) */
export function DuaFigurHati(props: P) {
  return (
    <svg {...base} viewBox="0 0 120 100" {...props}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 46 L40 76 M40 76 L32 94 M40 76 L48 94 M40 52 L60 60 M40 52 L24 66" stroke={M} strokeWidth="10" />
        <path d="M80 46 L80 76 M80 76 L72 94 M80 76 L88 94 M80 52 L60 60 M80 52 L96 66" stroke={H} strokeWidth="10" />
      </g>
      <circle cx="40" cy="32" r="11" fill={M} />
      <circle cx="80" cy="32" r="11" fill={H} />
      <path d="M54 12 q6 -8 12 0 q6 -8 12 0 q0 8 -12 14 q-12 -6 -12 -14z" fill={K} stroke={B} strokeWidth="2.5" transform="translate(-6 0)" />
    </svg>
  )
}

/** Celengan / kotak donasi dengan koin (pita Donasi) */
export function Celengan(props: P) {
  return (
    <svg {...base} viewBox="0 0 140 140" {...props}>
      <circle cx="70" cy="44" r="17" fill={K} stroke={B} strokeWidth="3" />
      <path d="M64 38 v12 M64 38 h5 a4 4 0 0 1 0 8 h-5 M69 46 l4 4" fill="none" stroke={B} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="20" y="56" width="100" height="66" rx="14" fill="#FFFFFF" stroke={B} strokeWidth="3" />
      <path d="M50 56 h40" stroke={B} strokeWidth="6" strokeLinecap="round" />
      <path d="M40 84 h60 M40 100 h38" stroke={PU} strokeWidth="8" strokeLinecap="round" />
      <path d="M100 22 l8 -8 M106 36 l11 -2 M40 22 l-8 -8" stroke={B} strokeWidth="3" strokeLinecap="round" />
      <path d="M14 130 C50 125 90 134 128 128" fill="none" stroke={B} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** Kios beratap kuning (Usaha OTM) */
export function Kios(props: P) {
  return (
    <svg {...base} viewBox="0 0 180 120" {...props}>
      <path d="M20 44 H160 L152 28 H28 Z" fill="#FFFFFF" stroke={B} strokeWidth="3" strokeLinejoin="round" />
      <path d="M20 44 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0" fill={K} stroke={B} strokeWidth="3" strokeLinejoin="round" />
      <path d="M30 52 V110 M150 52 V110 M14 110 H166" stroke={B} strokeWidth="3" strokeLinecap="round" />
      <rect x="42" y="78" width="96" height="32" fill="#FFFFFF" stroke={B} strokeWidth="3" />
      <circle cx="62" cy="70" r="7" fill={M} />
      <circle cx="82" cy="70" r="7" fill={H} />
      <rect x="96" y="62" width="14" height="16" rx="2" fill={PU} stroke={B} strokeWidth="2.5" />
    </svg>
  )
}

/** Papan formulir dengan centang (pita "Butuh bantuan?") */
export function PapanFormulir(props: P) {
  return (
    <svg {...base} viewBox="0 0 110 120" {...props}>
      <rect x="16" y="16" width="70" height="92" rx="6" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="3" />
      <rect x="36" y="8" width="30" height="14" rx="4" fill={K} />
      <path d="M28 44 l6 6 10 -12 M28 70 l6 6 10 -12" fill="none" stroke={H} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 46 h22 M52 72 h22 M28 94 h46" stroke={B} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M90 60 l12 -12 6 6 -12 12 -8 2 z" fill={K} stroke="#FFFFFF" strokeWidth="2" />
    </svg>
  )
}

/** Dokumen + grafik batang + koin (Laporan Donasi) */
export function DokumenGrafik(props: P) {
  return (
    <svg {...base} viewBox="0 0 180 120" {...props}>
      <rect x="40" y="10" width="80" height="102" rx="6" fill="#FFFFFF" stroke={B} strokeWidth="3" />
      <path d="M56 30 h48 M56 42 h34" stroke={B} strokeWidth="3" strokeLinecap="round" />
      <path d="M60 96 V76 M76 96 V62 M92 96 V70 M108 96 V54" stroke={H} strokeWidth="9" strokeLinecap="round" />
      <circle cx="134" cy="84" r="18" fill={K} stroke={B} strokeWidth="3" />
      <circle cx="146" cy="58" r="12" fill={K} stroke={B} strokeWidth="3" />
      <path d="M18 112 C60 106 120 116 170 110" fill="none" stroke={B} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** Laptop berhati (Penerima Bantuan, strip judul) */
export function LaptopHati(props: P) {
  return (
    <svg {...base} viewBox="0 0 180 120" {...props}>
      <rect x="36" y="18" width="104" height="66" rx="5" fill={PU} stroke={B} strokeWidth="3" />
      <path d="M18 94 H158 L148 108 H28 Z" fill="#FFFFFF" stroke={B} strokeWidth="3" strokeLinejoin="round" />
      <path d="M74 44 q7 -10 14 0 q7 -10 14 0 q0 10 -14 20 q-14 -10 -14 -20z" fill={M} stroke={B} strokeWidth="2.5" />
      <path d="M150 20 l10 -6 M154 40 l12 0 M28 22 l-10 -6" stroke={B} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** Laptop berhati kecil (kartu penerima di Beranda) */
export function LaptopHatiKecil(props: P) {
  return (
    <svg {...base} viewBox="0 0 60 48" {...props}>
      <rect x="10" y="6" width="40" height="28" rx="3" fill={PU} stroke={B} strokeWidth="2.5" />
      <path d="M4 38 H56 L52 44 H8 Z" fill="#FFFFFF" stroke={B} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M24 16 q3 -4 6 0 q3 -4 6 0 q0 4 -6 8 q-6 -4 -6 -8z" fill={M} />
    </svg>
  )
}

/** Tiga figur bergandengan + bintang (Tentang Kami) */
export function TigaFigurBintang(props: P) {
  return (
    <svg {...base} viewBox="0 0 200 120" {...props}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 52 L50 86 M50 86 L40 112 M50 86 L60 112 M50 60 L76 70 M50 60 L32 78" stroke={M} strokeWidth="11" />
        <path d="M100 48 L100 84 M100 84 L90 112 M100 84 L110 112 M100 56 L76 70 M100 56 L124 70" stroke={K} strokeWidth="11" />
        <path d="M150 52 L150 86 M150 86 L140 112 M150 86 L160 112 M150 60 L124 70 M150 60 L168 78" stroke={H} strokeWidth="11" />
      </g>
      <circle cx="50" cy="36" r="12" fill={M} />
      <circle cx="100" cy="31" r="12" fill={K} />
      <circle cx="150" cy="36" r="12" fill={H} />
      <polygon points="100,0 104,10 114,10 106,16 109,26 100,20 91,26 94,16 86,10 96,10" fill={K} stroke={B} strokeWidth="2" strokeLinejoin="round" transform="translate(0 -2)" />
    </svg>
  )
}

/** Bintang kecil (pojok kiri bawah foto hero) */
export function Bintang(props: P) {
  return (
    <svg {...base} viewBox="0 0 80 80" {...props}>
      <polygon points="40,4 49,29 76,29 54,45 62,71 40,55 18,71 26,45 4,29 31,29" fill={K} stroke={B} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

/** Kilau kecil (pojok kanan atas foto hero) */
export function Kilau(props: P) {
  return (
    <svg {...base} viewBox="0 0 60 60" {...props}>
      <path d="M30 6 v14 M30 40 v14 M6 30 h14 M40 30 h14" stroke={B} strokeWidth="3" strokeLinecap="round" />
      <circle cx="30" cy="30" r="5" fill={K} />
    </svg>
  )
}

/** Tepi bawah hero bergelombang */
export function Gelombang(props: P) {
  return (
    <svg {...base} viewBox="0 0 1440 40" preserveAspectRatio="none" {...props}>
      <path d="M0 26 C180 6 360 36 560 22 S940 4 1120 20 S1340 34 1440 18 L1440 40 L0 40 Z" fill="#FFFFFF" />
    </svg>
  )
}
