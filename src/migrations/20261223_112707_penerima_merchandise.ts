import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_penerima_status" AS ENUM('lolos', 'mundur', 'tidak-lolos');
  CREATE TABLE "merchandise" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nama" varchar NOT NULL,
  	"harga" varchar NOT NULL,
  	"deskripsi" varchar,
  	"foto_id" integer,
  	"tampil" boolean DEFAULT true,
  	"urutan" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "penerima" ALTER COLUMN "izin_publikasi" SET DEFAULT true;
  ALTER TABLE "penerima" ADD COLUMN "fakultas" varchar;
  ALTER TABLE "penerima" ADD COLUMN "urutan" numeric;
  ALTER TABLE "penerima" ADD COLUMN "status" "enum_penerima_status" DEFAULT 'lolos' NOT NULL;
  ALTER TABLE "penerima" ADD COLUMN "jenis_bantuan" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "merchandise_id" integer;
  ALTER TABLE "pengaturan" ADD COLUMN "wa_merchandise" varchar;
  ALTER TABLE "merchandise" ADD CONSTRAINT "merchandise_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "merchandise_foto_idx" ON "merchandise" USING btree ("foto_id");
  CREATE INDEX "merchandise_updated_at_idx" ON "merchandise" USING btree ("updated_at");
  CREATE INDEX "merchandise_created_at_idx" ON "merchandise" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_merchandise_fk" FOREIGN KEY ("merchandise_id") REFERENCES "public"."merchandise"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_merchandise_id_idx" ON "payload_locked_documents_rels" USING btree ("merchandise_id");
  ALTER TABLE "penerima" DROP COLUMN "jenis";
  ALTER TABLE "penerima" DROP COLUMN "tanggal";
  DROP TYPE "public"."enum_penerima_jenis";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_penerima_jenis" AS ENUM('dana', 'laptop', 'sarana', 'lainnya');
  ALTER TABLE "merchandise" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "merchandise" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_merchandise_fk";
  
  DROP INDEX "payload_locked_documents_rels_merchandise_id_idx";
  ALTER TABLE "penerima" ALTER COLUMN "izin_publikasi" SET DEFAULT false;
  ALTER TABLE "penerima" ADD COLUMN "jenis" "enum_penerima_jenis" NOT NULL;
  ALTER TABLE "penerima" ADD COLUMN "tanggal" timestamp(3) with time zone NOT NULL;
  ALTER TABLE "penerima" DROP COLUMN "fakultas";
  ALTER TABLE "penerima" DROP COLUMN "urutan";
  ALTER TABLE "penerima" DROP COLUMN "status";
  ALTER TABLE "penerima" DROP COLUMN "jenis_bantuan";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "merchandise_id";
  ALTER TABLE "pengaturan" DROP COLUMN "wa_merchandise";
  DROP TYPE "public"."enum_penerima_status";`)
}
