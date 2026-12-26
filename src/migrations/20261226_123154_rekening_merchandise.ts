import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pengaturan" ADD COLUMN "rekening_merchandise_bank" varchar;
  ALTER TABLE "pengaturan" ADD COLUMN "rekening_merchandise_nomor" varchar;
  ALTER TABLE "pengaturan" ADD COLUMN "rekening_merchandise_atas_nama" varchar;
  -- Rekening merchandise dari panitia; admin bisa mengubahnya di Pengaturan Situs.
  UPDATE "pengaturan" SET
    "rekening_merchandise_bank" = 'Bank Jago',
    "rekening_merchandise_nomor" = '109481973664',
    "rekening_merchandise_atas_nama" = 'Ajeng Sekar Tanjung Sari';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pengaturan" DROP COLUMN "rekening_merchandise_bank";
  ALTER TABLE "pengaturan" DROP COLUMN "rekening_merchandise_nomor";
  ALTER TABLE "pengaturan" DROP COLUMN "rekening_merchandise_atas_nama";`)
}
