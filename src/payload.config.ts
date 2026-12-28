import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { id } from '@payloadcms/translations/languages/id'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Dokumen } from './collections/Dokumen'
import { GaleriKegiatan } from './collections/GaleriKegiatan'
import { Laporan } from './collections/Laporan'
import { Media } from './collections/Media'
import { PenerimaBantuan } from './collections/PenerimaBantuan'
import { Pengurus } from './collections/Pengurus'
import { Pesanan } from './collections/Pesanan'
import { Merchandise } from './collections/Merchandise'
import { UsahaOtm } from './collections/UsahaOtm'
import { Users } from './collections/Users'
import { Beranda } from './globals/Beranda'
import { PengaturanSitus } from './globals/PengaturanSitus'
import { RingkasanDana } from './globals/RingkasanDana'
import { TentangKami } from './globals/TentangKami'
import { denganRevalidasi, globalDenganRevalidasi } from './lib/revalidasi'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Penyimpanan file (foto, flyer, PDF) di storage S3-compatible.
// Aktif bila S3_BUCKET diisi. Wajib diisi untuk deploy di Vercel.
const useS3 = Boolean(process.env.S3_BUCKET)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    // Selalu terang, mengikuti tampilan website utama.
    theme: 'light',
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · Admin KOMITS 2025',
      icons: [{ rel: 'icon', type: 'image/png', url: '/komits-logo.png' }],
    },
    components: {
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Ikon#Ikon',
      },
      beforeDashboard: ['/components/admin/TugasCepat#TugasCepat'],
    },
  },
  i18n: {
    supportedLanguages: { id },
    fallbackLanguage: 'id',
  },
  collections: [
    ...[Laporan, PenerimaBantuan, UsahaOtm, Merchandise, GaleriKegiatan, Pengurus, Media, Dokumen].map(denganRevalidasi),
    Pesanan,
    Users,
  ],
  globals: [RingkasanDana, Beranda, TentangKami, PengaturanSitus].map(globalDenganRevalidasi),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    // Skema database hanya berubah lewat migrasi (npm run migrate:create).
    push: false,
    // Di produksi, migrasi database dijalankan otomatis saat aplikasi start.
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: useS3,
      collections: {
        media: true,
        dokumen: true,
      },
      bucket: process.env.S3_BUCKET || '',
      config: {
        endpoint: process.env.S3_ENDPOINT || undefined,
        region: process.env.S3_REGION || 'auto',
        forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
})
