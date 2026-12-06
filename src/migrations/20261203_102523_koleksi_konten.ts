import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_penerima_jenis" AS ENUM('dana', 'laptop', 'sarana', 'lainnya');
  CREATE TYPE "public"."enum_usaha_kategori" AS ENUM('makanan', 'jasa', 'fashion', 'rumah', 'lainnya');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TABLE "laporan" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"periode" varchar NOT NULL,
  	"tahun" numeric NOT NULL,
  	"tanggal_unggah" timestamp(3) with time zone NOT NULL,
  	"file_pemasukan_id" integer,
  	"file_pengeluaran_id" integer,
  	"file_gabungan_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "penerima" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nama" varchar NOT NULL,
  	"jenis" "enum_penerima_jenis" NOT NULL,
  	"tanggal" timestamp(3) with time zone NOT NULL,
  	"keterangan" varchar,
  	"izin_publikasi" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "usaha" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nama" varchar NOT NULL,
  	"kategori" "enum_usaha_kategori" NOT NULL,
  	"deskripsi" varchar,
  	"catatan" varchar,
  	"whatsapp" varchar,
  	"aktif" boolean DEFAULT true,
  	"tayang_sampai" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "usaha_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "galeri" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"foto_id" integer NOT NULL,
  	"caption" varchar NOT NULL,
  	"tanggal" timestamp(3) with time zone,
  	"urutan" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pengurus" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"jabatan" varchar NOT NULL,
  	"nama" varchar NOT NULL,
  	"urutan" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "dokumen" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "beranda" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"judul_hero" varchar NOT NULL,
  	"subjudul_hero" varchar NOT NULL,
  	"foto_utama_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "tentang_misi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"teks" varchar NOT NULL
  );
  
  CREATE TABLE "tentang" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"latar_belakang" varchar NOT NULL,
  	"visi" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ringkasan_dana" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"dana_terkumpul" numeric NOT NULL,
  	"tanggal_update" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pengaturan_konfirmasi_donasi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nama" varchar NOT NULL,
  	"whatsapp" varchar NOT NULL
  );
  
  CREATE TABLE "pengaturan" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kontak_whatsapp" varchar NOT NULL,
  	"kontak_email" varchar NOT NULL,
  	"kontak_instagram" varchar NOT NULL,
  	"rekening_bank" varchar NOT NULL,
  	"rekening_nomor" varchar NOT NULL,
  	"rekening_atas_nama" varchar NOT NULL,
  	"qris_id" integer,
  	"google_form_url" varchar,
  	"biaya_iklan" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "media" ALTER COLUMN "alt" DROP NOT NULL;
  ALTER TABLE "users" ADD COLUMN "nama" varchar;
  ALTER TABLE "users" ADD COLUMN "role" "enum_users_role" DEFAULT 'editor' NOT NULL;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "laporan_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "penerima_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "usaha_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "galeri_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pengurus_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "dokumen_id" integer;
  ALTER TABLE "laporan" ADD CONSTRAINT "laporan_file_pemasukan_id_dokumen_id_fk" FOREIGN KEY ("file_pemasukan_id") REFERENCES "public"."dokumen"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "laporan" ADD CONSTRAINT "laporan_file_pengeluaran_id_dokumen_id_fk" FOREIGN KEY ("file_pengeluaran_id") REFERENCES "public"."dokumen"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "laporan" ADD CONSTRAINT "laporan_file_gabungan_id_dokumen_id_fk" FOREIGN KEY ("file_gabungan_id") REFERENCES "public"."dokumen"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "usaha_rels" ADD CONSTRAINT "usaha_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."usaha"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "usaha_rels" ADD CONSTRAINT "usaha_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "galeri" ADD CONSTRAINT "galeri_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "beranda" ADD CONSTRAINT "beranda_foto_utama_id_media_id_fk" FOREIGN KEY ("foto_utama_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tentang_misi" ADD CONSTRAINT "tentang_misi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tentang"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pengaturan_konfirmasi_donasi" ADD CONSTRAINT "pengaturan_konfirmasi_donasi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pengaturan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pengaturan" ADD CONSTRAINT "pengaturan_qris_id_media_id_fk" FOREIGN KEY ("qris_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "laporan_file_pemasukan_idx" ON "laporan" USING btree ("file_pemasukan_id");
  CREATE INDEX "laporan_file_pengeluaran_idx" ON "laporan" USING btree ("file_pengeluaran_id");
  CREATE INDEX "laporan_file_gabungan_idx" ON "laporan" USING btree ("file_gabungan_id");
  CREATE INDEX "laporan_updated_at_idx" ON "laporan" USING btree ("updated_at");
  CREATE INDEX "laporan_created_at_idx" ON "laporan" USING btree ("created_at");
  CREATE INDEX "penerima_updated_at_idx" ON "penerima" USING btree ("updated_at");
  CREATE INDEX "penerima_created_at_idx" ON "penerima" USING btree ("created_at");
  CREATE INDEX "usaha_updated_at_idx" ON "usaha" USING btree ("updated_at");
  CREATE INDEX "usaha_created_at_idx" ON "usaha" USING btree ("created_at");
  CREATE INDEX "usaha_rels_order_idx" ON "usaha_rels" USING btree ("order");
  CREATE INDEX "usaha_rels_parent_idx" ON "usaha_rels" USING btree ("parent_id");
  CREATE INDEX "usaha_rels_path_idx" ON "usaha_rels" USING btree ("path");
  CREATE INDEX "usaha_rels_media_id_idx" ON "usaha_rels" USING btree ("media_id");
  CREATE INDEX "galeri_foto_idx" ON "galeri" USING btree ("foto_id");
  CREATE INDEX "galeri_updated_at_idx" ON "galeri" USING btree ("updated_at");
  CREATE INDEX "galeri_created_at_idx" ON "galeri" USING btree ("created_at");
  CREATE INDEX "pengurus_updated_at_idx" ON "pengurus" USING btree ("updated_at");
  CREATE INDEX "pengurus_created_at_idx" ON "pengurus" USING btree ("created_at");
  CREATE INDEX "dokumen_updated_at_idx" ON "dokumen" USING btree ("updated_at");
  CREATE INDEX "dokumen_created_at_idx" ON "dokumen" USING btree ("created_at");
  CREATE UNIQUE INDEX "dokumen_filename_idx" ON "dokumen" USING btree ("filename");
  CREATE INDEX "beranda_foto_utama_idx" ON "beranda" USING btree ("foto_utama_id");
  CREATE INDEX "tentang_misi_order_idx" ON "tentang_misi" USING btree ("_order");
  CREATE INDEX "tentang_misi_parent_id_idx" ON "tentang_misi" USING btree ("_parent_id");
  CREATE INDEX "pengaturan_konfirmasi_donasi_order_idx" ON "pengaturan_konfirmasi_donasi" USING btree ("_order");
  CREATE INDEX "pengaturan_konfirmasi_donasi_parent_id_idx" ON "pengaturan_konfirmasi_donasi" USING btree ("_parent_id");
  CREATE INDEX "pengaturan_qris_idx" ON "pengaturan" USING btree ("qris_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_laporan_fk" FOREIGN KEY ("laporan_id") REFERENCES "public"."laporan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_penerima_fk" FOREIGN KEY ("penerima_id") REFERENCES "public"."penerima"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_usaha_fk" FOREIGN KEY ("usaha_id") REFERENCES "public"."usaha"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_galeri_fk" FOREIGN KEY ("galeri_id") REFERENCES "public"."galeri"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pengurus_fk" FOREIGN KEY ("pengurus_id") REFERENCES "public"."pengurus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_dokumen_fk" FOREIGN KEY ("dokumen_id") REFERENCES "public"."dokumen"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_laporan_id_idx" ON "payload_locked_documents_rels" USING btree ("laporan_id");
  CREATE INDEX "payload_locked_documents_rels_penerima_id_idx" ON "payload_locked_documents_rels" USING btree ("penerima_id");
  CREATE INDEX "payload_locked_documents_rels_usaha_id_idx" ON "payload_locked_documents_rels" USING btree ("usaha_id");
  CREATE INDEX "payload_locked_documents_rels_galeri_id_idx" ON "payload_locked_documents_rels" USING btree ("galeri_id");
  CREATE INDEX "payload_locked_documents_rels_pengurus_id_idx" ON "payload_locked_documents_rels" USING btree ("pengurus_id");
  CREATE INDEX "payload_locked_documents_rels_dokumen_id_idx" ON "payload_locked_documents_rels" USING btree ("dokumen_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "laporan" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "penerima" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "usaha" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "usaha_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "galeri" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pengurus" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "dokumen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "beranda" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tentang_misi" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tentang" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ringkasan_dana" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pengaturan_konfirmasi_donasi" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pengaturan" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "laporan" CASCADE;
  DROP TABLE "penerima" CASCADE;
  DROP TABLE "usaha" CASCADE;
  DROP TABLE "usaha_rels" CASCADE;
  DROP TABLE "galeri" CASCADE;
  DROP TABLE "pengurus" CASCADE;
  DROP TABLE "dokumen" CASCADE;
  DROP TABLE "beranda" CASCADE;
  DROP TABLE "tentang_misi" CASCADE;
  DROP TABLE "tentang" CASCADE;
  DROP TABLE "ringkasan_dana" CASCADE;
  DROP TABLE "pengaturan_konfirmasi_donasi" CASCADE;
  DROP TABLE "pengaturan" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_laporan_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_penerima_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_usaha_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_galeri_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pengurus_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_dokumen_fk";
  
  DROP INDEX "payload_locked_documents_rels_laporan_id_idx";
  DROP INDEX "payload_locked_documents_rels_penerima_id_idx";
  DROP INDEX "payload_locked_documents_rels_usaha_id_idx";
  DROP INDEX "payload_locked_documents_rels_galeri_id_idx";
  DROP INDEX "payload_locked_documents_rels_pengurus_id_idx";
  DROP INDEX "payload_locked_documents_rels_dokumen_id_idx";
  ALTER TABLE "media" ALTER COLUMN "alt" SET NOT NULL;
  ALTER TABLE "users" DROP COLUMN "nama";
  ALTER TABLE "users" DROP COLUMN "role";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "laporan_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "penerima_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "usaha_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "galeri_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pengurus_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "dokumen_id";
  DROP TYPE "public"."enum_penerima_jenis";
  DROP TYPE "public"."enum_usaha_kategori";
  DROP TYPE "public"."enum_users_role";`)
}
