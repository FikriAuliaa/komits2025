import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "merchandise_pilihan" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nama" varchar NOT NULL
  );
  
  CREATE TABLE "merchandise_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  ALTER TABLE "merchandise" ALTER COLUMN "harga" SET DATA TYPE numeric USING NULLIF(regexp_replace("harga", '[^0-9]', '', 'g'), '')::numeric;
  ALTER TABLE "merchandise" ALTER COLUMN "foto_id" SET NOT NULL;
  ALTER TABLE "merchandise" ADD COLUMN "nama_pilihan" varchar;
  ALTER TABLE "merchandise" ADD COLUMN "stok" numeric;
  ALTER TABLE "merchandise_pilihan" ADD CONSTRAINT "merchandise_pilihan_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."merchandise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "merchandise_rels" ADD CONSTRAINT "merchandise_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."merchandise"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "merchandise_rels" ADD CONSTRAINT "merchandise_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "merchandise_pilihan_order_idx" ON "merchandise_pilihan" USING btree ("_order");
  CREATE INDEX "merchandise_pilihan_parent_id_idx" ON "merchandise_pilihan" USING btree ("_parent_id");
  CREATE INDEX "merchandise_rels_order_idx" ON "merchandise_rels" USING btree ("order");
  CREATE INDEX "merchandise_rels_parent_idx" ON "merchandise_rels" USING btree ("parent_id");
  CREATE INDEX "merchandise_rels_path_idx" ON "merchandise_rels" USING btree ("path");
  CREATE INDEX "merchandise_rels_media_id_idx" ON "merchandise_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "merchandise_pilihan" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "merchandise_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "merchandise_pilihan" CASCADE;
  DROP TABLE "merchandise_rels" CASCADE;
  ALTER TABLE "merchandise" ALTER COLUMN "harga" SET DATA TYPE varchar;
  ALTER TABLE "merchandise" ALTER COLUMN "foto_id" DROP NOT NULL;
  ALTER TABLE "merchandise" DROP COLUMN "nama_pilihan";
  ALTER TABLE "merchandise" DROP COLUMN "stok";`)
}
