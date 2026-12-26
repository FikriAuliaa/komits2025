import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pengaturan" ADD COLUMN "kolom_penerima_fakultas" boolean DEFAULT true;
  ALTER TABLE "pengaturan" ADD COLUMN "kolom_penerima_status" boolean DEFAULT true;
  ALTER TABLE "pengaturan" ADD COLUMN "kolom_penerima_jenis_bantuan" boolean DEFAULT true;
  ALTER TABLE "pengaturan" ADD COLUMN "kolom_penerima_keterangan" boolean DEFAULT true;
  ALTER TABLE "galeri" DROP COLUMN "caption";
  ALTER TABLE "galeri" DROP COLUMN "tanggal";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "galeri" ADD COLUMN "caption" varchar NOT NULL;
  ALTER TABLE "galeri" ADD COLUMN "tanggal" timestamp(3) with time zone;
  ALTER TABLE "pengaturan" DROP COLUMN "kolom_penerima_fakultas";
  ALTER TABLE "pengaturan" DROP COLUMN "kolom_penerima_status";
  ALTER TABLE "pengaturan" DROP COLUMN "kolom_penerima_jenis_bantuan";
  ALTER TABLE "pengaturan" DROP COLUMN "kolom_penerima_keterangan";`)
}
