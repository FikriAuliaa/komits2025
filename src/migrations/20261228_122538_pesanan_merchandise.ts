import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pesanan_status" AS ENUM('baru', 'lunas', 'selesai', 'batal');
  CREATE TYPE "public"."enum_pesanan_pengiriman" AS ENUM('dikirim', 'ambil');
  CREATE TABLE "pesanan_barang" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nama" varchar NOT NULL,
  	"pilihan" varchar,
  	"jumlah" numeric NOT NULL,
  	"harga" numeric NOT NULL
  );
  
  CREATE TABLE "pesanan" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kode" varchar NOT NULL,
  	"status" "enum_pesanan_status" DEFAULT 'baru' NOT NULL,
  	"total" numeric NOT NULL,
  	"nama" varchar NOT NULL,
  	"whatsapp" varchar NOT NULL,
  	"pengiriman" "enum_pesanan_pengiriman" NOT NULL,
  	"alamat" varchar,
  	"catatan" varchar,
  	"catatan_panitia" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pesanan_id" integer;
  ALTER TABLE "pengaturan" ADD COLUMN "sheet_laporan_url" varchar;
  ALTER TABLE "pesanan_barang" ADD CONSTRAINT "pesanan_barang_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pesanan"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pesanan_barang_order_idx" ON "pesanan_barang" USING btree ("_order");
  CREATE INDEX "pesanan_barang_parent_id_idx" ON "pesanan_barang" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pesanan_kode_idx" ON "pesanan" USING btree ("kode");
  CREATE INDEX "pesanan_updated_at_idx" ON "pesanan" USING btree ("updated_at");
  CREATE INDEX "pesanan_created_at_idx" ON "pesanan" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pesanan_fk" FOREIGN KEY ("pesanan_id") REFERENCES "public"."pesanan"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_pesanan_id_idx" ON "payload_locked_documents_rels" USING btree ("pesanan_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pesanan_barang" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pesanan" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pesanan_barang" CASCADE;
  DROP TABLE "pesanan" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pesanan_fk";
  
  DROP INDEX "payload_locked_documents_rels_pesanan_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pesanan_id";
  ALTER TABLE "pengaturan" DROP COLUMN "sheet_laporan_url";
  DROP TYPE "public"."enum_pesanan_status";
  DROP TYPE "public"."enum_pesanan_pengiriman";`)
}
