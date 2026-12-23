import * as migration_20261203_100953_initial from './20261203_100953_initial';
import * as migration_20261203_102523_koleksi_konten from './20261203_102523_koleksi_konten';
import * as migration_20261223_112707_penerima_merchandise from './20261223_112707_penerima_merchandise';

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
    name: '20261223_112707_penerima_merchandise'
  },
];
