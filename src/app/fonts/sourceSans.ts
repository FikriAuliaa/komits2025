import localFont from 'next/font/local'

// Source Sans 3 (SIL OFL), di-host sendiri agar tidak bergantung pada Google Fonts.
export const sourceSans = localFont({
  src: [
    { path: './source-sans-3-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './source-sans-3-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './source-sans-3-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-source-sans',
})
