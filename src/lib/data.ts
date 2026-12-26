import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { cache } from 'react'

import type { Beranda, Pengaturan, RingkasanDana, Tentang } from '@/payload-types'

// Semua query publik memakai overrideAccess: false agar aturan akses berlaku
// (mis. penerima tanpa izin publikasi dan usaha nonaktif tidak ikut tampil).

// Image dibangun di CI tanpa database. Saat build, query mengembalikan data kosong;
// halaman hasil build itu dibuang di Dockerfile sehingga versi aslinya dibuat saat pertama dibuka.
const saatBuild = process.env.NEXT_PHASE === 'phase-production-build'
const klienKosong = {
  find: async () => ({ docs: [], totalDocs: 0 }),
  findGlobal: async () => ({}),
  count: async () => ({ totalDocs: 0 }),
} as unknown as Payload

export const getClient = cache(async () => (saatBuild ? klienKosong : getPayload({ config })))

// Global yang belum pernah diisi (database baru, sebelum seed) diberi nilai kosong
// agar halaman tetap tampil, bukan error.

export const getPengaturan = cache(async () => {
  const g = await (await getClient()).findGlobal({ slug: 'pengaturan', depth: 1, overrideAccess: false })
  return {
    ...g,
    kontak: {
      whatsapp: g.kontak?.whatsapp ?? '',
      email: g.kontak?.email ?? '',
      instagram: (g.kontak?.instagram ?? '').replace(/^@/, ''),
    },
    rekening: {
      bank: g.rekening?.bank ?? '',
      nomor: g.rekening?.nomor ?? '',
      atasNama: g.rekening?.atasNama ?? '',
    },
    // Kosong berarti merchandise memakai rekening donasi.
    rekeningMerchandise: g.rekeningMerchandise?.nomor
      ? {
          bank: g.rekeningMerchandise.bank ?? '',
          nomor: g.rekeningMerchandise.nomor,
          atasNama: g.rekeningMerchandise.atasNama ?? '',
        }
      : {
          bank: g.rekening?.bank ?? '',
          nomor: g.rekening?.nomor ?? '',
          atasNama: g.rekening?.atasNama ?? '',
        },
    konfirmasiDonasi: g.konfirmasiDonasi ?? [],
    kolomPenerima: {
      fakultas: g.kolomPenerima?.fakultas ?? true,
      status: g.kolomPenerima?.status ?? true,
      jenisBantuan: g.kolomPenerima?.jenisBantuan ?? true,
      keterangan: g.kolomPenerima?.keterangan ?? true,
    },
  } satisfies Pengaturan
})

export const getRingkasan = cache(async () => {
  const g = await (await getClient()).findGlobal({ slug: 'ringkasan-dana', depth: 0, overrideAccess: false })
  return { ...g, danaTerkumpul: g.danaTerkumpul ?? 0, tanggalUpdate: g.tanggalUpdate ?? '' } satisfies RingkasanDana
})

export const getBeranda = cache(async () => {
  const g = await (await getClient()).findGlobal({ slug: 'beranda', depth: 1, overrideAccess: false })
  return { ...g, judulHero: g.judulHero ?? '', subjudulHero: g.subjudulHero ?? '' } satisfies Beranda
})

export const getTentang = cache(async () => {
  const g = await (await getClient()).findGlobal({ slug: 'tentang', depth: 0, overrideAccess: false })
  return { ...g, latarBelakang: g.latarBelakang ?? '', visi: g.visi ?? '', misi: g.misi ?? [] } satisfies Tentang
})

export const getLaporan = cache(async (limit = 100) =>
  (
    await (await getClient()).find({
      collection: 'laporan',
      sort: '-tanggalUnggah',
      limit,
      depth: 1,
      overrideAccess: false,
    })
  ).docs,
)

export const getPenerima = cache(async (limit = 500, hanyaLolos = false) => {
  const client = await getClient()
  const [res, lolos] = await Promise.all([
    client.find({
      collection: 'penerima',
      sort: 'urutan',
      limit,
      depth: 0,
      overrideAccess: false,
      ...(hanyaLolos ? { where: { status: { equals: 'lolos' } } } : {}),
    }),
    client.count({ collection: 'penerima', where: { status: { equals: 'lolos' } }, overrideAccess: false }),
  ])
  return { docs: res.docs, total: lolos.totalDocs }
})

export const getMerchandise = cache(async (limit = 200) =>
  (
    await (await getClient()).find({
      collection: 'merchandise',
      sort: 'urutan',
      limit,
      depth: 1,
      overrideAccess: false,
    })
  ).docs,
)

/** Satu produk yang tampil; null bila tidak ada atau disembunyikan. */
export const getProduk = cache(async (id: number) => {
  const res = await (await getClient()).find({
    collection: 'merchandise',
    where: { id: { equals: id } },
    limit: 1,
    depth: 1,
    overrideAccess: false,
  })
  return res.docs[0] ?? null
})

export const getUsaha = cache(async (limit = 200) =>
  (
    await (await getClient()).find({
      collection: 'usaha',
      sort: '-createdAt',
      limit,
      depth: 1,
      overrideAccess: false,
    })
  ).docs,
)

export const getGaleri = cache(async (limit = 4) =>
  (
    await (await getClient()).find({
      collection: 'galeri',
      sort: 'urutan',
      limit,
      depth: 1,
      overrideAccess: false,
    })
  ).docs,
)

export const getPengurus = cache(async () =>
  (
    await (await getClient()).find({
      collection: 'pengurus',
      sort: 'urutan',
      limit: 100,
      depth: 0,
      overrideAccess: false,
    })
  ).docs,
)
