import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // Untuk Docker / server sendiri: menghasilkan server mandiri di .next/standalone
  output: 'standalone',
  // File yang dibaca saat runtime oleh /og.png ikut disalin ke build standalone.
  outputFileTracingIncludes: {
    '/og.png': ['./src/app/fonts/*.woff'],
  },
  experimental: {
    // Halaman 404 bergaya situs untuk alamat yang tidak ada (app/global-not-found.tsx)
    globalNotFound: true,
  },
  images: {
    localPatterns: [
      { pathname: '/api/media/file/**' },
      { pathname: '/komits-logo.png' },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
