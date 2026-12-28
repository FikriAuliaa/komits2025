import * as migration_20261203_100953_initial from './20261203_100953_initial';
import * as migration_20261203_102523_koleksi_konten from './20261203_102523_koleksi_konten';
import * as migration_20261223_112707_penerima_merchandise from './20261223_112707_penerima_merchandise';
import * as migration_20261226_065426_galeri_kolom_penerima from './20261226_065426_galeri_kolom_penerima';
import * as migration_20261226_093000_merchandise_toko from './20261226_093000_merchandise_toko';
import * as migration_20261226_123154_rekening_merchandise from './20261226_123154_rekening_merchandise';
import * as migration_20261228_122538_pesanan_merchandise from './20261228_122538_pesanan_merchandise';

export const migrations = [
  {
    up: migration_20261203_100953_initial.up,
    down: migration_20261203_100953_initial.down,
    name: '20261203_100953_initial',
  },
  {
    up: migration_20261203_102523_koleksi_konten.up,
    down: migration_20261203_102523_koleksi_konten.down,
    name: '20261203_102523_koleksi_konten',
  },
  {
    up: migration_20261223_112707_penerima_merchandise.up,
    down: migration_20261223_112707_penerima_merchandise.down,
    name: '20261223_112707_penerima_merchandise',
  },
  {
    up: migration_20261226_065426_galeri_kolom_penerima.up,
    down: migration_20261226_065426_galeri_kolom_penerima.down,
    name: '20261226_065426_galeri_kolom_penerima',
  },
  {
    up: migration_20261226_093000_merchandise_toko.up,
    down: migration_20261226_093000_merchandise_toko.down,
    name: '20261226_093000_merchandise_toko',
  },
  {
    up: migration_20261226_123154_rekening_merchandise.up,
    down: migration_20261226_123154_rekening_merchandise.down,
    name: '20261226_123154_rekening_merchandise',
  },
  {
    up: migration_20261228_122538_pesanan_merchandise.up,
    down: migration_20261228_122538_pesanan_merchandise.down,
    name: '20261228_122538_pesanan_merchandise'
  },
];
