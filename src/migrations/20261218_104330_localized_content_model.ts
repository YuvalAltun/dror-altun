import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // News and stories move to localized tables; their rows are re-created by scripts/import-wp.ts.
  await db.execute(sql`
   DELETE FROM "_posts_v"; DELETE FROM "posts"; DELETE FROM "_stories_v"; DELETE FROM "stories";`)
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('he', 'en');
  CREATE TYPE "public"."enum_posts_category" AS ENUM('site', 'memory', 'media', 'foundation');
  CREATE TYPE "public"."enum__posts_v_version_category" AS ENUM('site', 'memory', 'media', 'foundation');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('he', 'en');
  CREATE TYPE "public"."enum_stories_category" AS ENUM('fam', 'unit', 'friends');
  CREATE TYPE "public"."enum__stories_v_version_category" AS ENUM('fam', 'unit', 'friends');
  CREATE TYPE "public"."enum__stories_v_published_locale" AS ENUM('he', 'en');
  CREATE TYPE "public"."enum_gallery_category" AS ENUM('child', 'family', 'trips', 'unit', 'friends', 'memory');
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"content" jsonb,
  	"slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"version_slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "stories_locales" (
  	"title" varchar,
  	"name" varchar,
  	"role" varchar,
  	"quote" varchar,
  	"content" jsonb,
  	"slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_stories_v_locales" (
  	"version_title" varchar,
  	"version_name" varchar,
  	"version_role" varchar,
  	"version_quote" varchar,
  	"version_content" jsonb,
  	"version_slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "gallery" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"image_id" integer NOT NULL,
  	"category" "enum_gallery_category" NOT NULL,
  	"on_home" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "gallery_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE IF EXISTS "pages" CASCADE;
  DROP TABLE IF EXISTS "_pages_v" CASCADE;
  DROP TABLE IF EXISTS "site_settings" CASCADE;
  ALTER TABLE "posts" DROP CONSTRAINT IF EXISTS "posts_featured_image_id_media_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT IF EXISTS "posts_meta_image_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT IF EXISTS "_posts_v_version_featured_image_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT IF EXISTS "_posts_v_version_meta_image_id_media_id_fk";
  
  ALTER TABLE "stories" DROP CONSTRAINT IF EXISTS "stories_featured_image_id_media_id_fk";
  
  ALTER TABLE "stories" DROP CONSTRAINT IF EXISTS "stories_meta_image_id_media_id_fk";
  
  ALTER TABLE "_stories_v" DROP CONSTRAINT IF EXISTS "_stories_v_version_featured_image_id_media_id_fk";
  
  ALTER TABLE "_stories_v" DROP CONSTRAINT IF EXISTS "_stories_v_version_meta_image_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_pages_fk";
  
  DROP INDEX IF EXISTS "posts_language_idx";
  DROP INDEX IF EXISTS "posts_slug_idx";
  DROP INDEX IF EXISTS "posts_featured_image_idx";
  DROP INDEX IF EXISTS "posts_path_idx";
  DROP INDEX IF EXISTS "posts_meta_meta_image_idx";
  DROP INDEX IF EXISTS "_posts_v_version_version_language_idx";
  DROP INDEX IF EXISTS "_posts_v_version_version_slug_idx";
  DROP INDEX IF EXISTS "_posts_v_version_version_featured_image_idx";
  DROP INDEX IF EXISTS "_posts_v_version_version_path_idx";
  DROP INDEX IF EXISTS "_posts_v_version_meta_version_meta_image_idx";
  DROP INDEX IF EXISTS "stories_language_idx";
  DROP INDEX IF EXISTS "stories_slug_idx";
  DROP INDEX IF EXISTS "stories_featured_image_idx";
  DROP INDEX IF EXISTS "stories_path_idx";
  DROP INDEX IF EXISTS "stories_meta_meta_image_idx";
  DROP INDEX IF EXISTS "_stories_v_version_version_language_idx";
  DROP INDEX IF EXISTS "_stories_v_version_version_slug_idx";
  DROP INDEX IF EXISTS "_stories_v_version_version_featured_image_idx";
  DROP INDEX IF EXISTS "_stories_v_version_version_path_idx";
  DROP INDEX IF EXISTS "_stories_v_version_meta_version_meta_image_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_pages_id_idx";
  ALTER TABLE "posts" ADD COLUMN "category" "enum_posts_category" DEFAULT 'site';
  ALTER TABLE "posts" ADD COLUMN "image_id" integer;
  ALTER TABLE "posts" ADD COLUMN "pinned" boolean DEFAULT false;
  ALTER TABLE "_posts_v" ADD COLUMN "version_category" "enum__posts_v_version_category" DEFAULT 'site';
  ALTER TABLE "_posts_v" ADD COLUMN "version_image_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_pinned" boolean DEFAULT false;
  ALTER TABLE "_posts_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_posts_v" ADD COLUMN "published_locale" "enum__posts_v_published_locale";
  ALTER TABLE "stories" ADD COLUMN "category" "enum_stories_category";
  ALTER TABLE "stories" ADD COLUMN "on_home" boolean DEFAULT false;
  ALTER TABLE "_stories_v" ADD COLUMN "version_category" "enum__stories_v_version_category";
  ALTER TABLE "_stories_v" ADD COLUMN "version_on_home" boolean DEFAULT false;
  ALTER TABLE "_stories_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_stories_v" ADD COLUMN "published_locale" "enum__stories_v_published_locale";
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "gallery_id" integer;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stories_locales" ADD CONSTRAINT "stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stories_v_locales" ADD CONSTRAINT "_stories_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "gallery" ADD CONSTRAINT "gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gallery_locales" ADD CONSTRAINT "gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gallery"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_slug_idx" ON "posts_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "stories_slug_idx" ON "stories_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "stories_locales_locale_parent_id_unique" ON "stories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "stories_locales_parent_id_idx" ON "stories_locales" USING btree ("_parent_id");
  CREATE INDEX "_stories_v_version_version_slug_idx" ON "_stories_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_stories_v_locales_locale_parent_id_unique" ON "_stories_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_stories_v_locales_parent_id_idx" ON "_stories_v_locales" USING btree ("_parent_id");
  CREATE INDEX "gallery__order_idx" ON "gallery" USING btree ("_order");
  CREATE INDEX "gallery_image_idx" ON "gallery" USING btree ("image_id");
  CREATE INDEX "gallery_updated_at_idx" ON "gallery" USING btree ("updated_at");
  CREATE INDEX "gallery_created_at_idx" ON "gallery" USING btree ("created_at");
  CREATE UNIQUE INDEX "gallery_locales_locale_parent_id_unique" ON "gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "gallery_locales_parent_id_idx" ON "gallery_locales" USING btree ("_parent_id");
  ALTER TABLE "posts" ADD CONSTRAINT "posts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_gallery_fk" FOREIGN KEY ("gallery_id") REFERENCES "public"."gallery"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_published_at_idx" ON "posts" USING btree ("published_at");
  CREATE INDEX "posts_image_idx" ON "posts" USING btree ("image_id");
  CREATE INDEX "_posts_v_version_version_published_at_idx" ON "_posts_v" USING btree ("version_published_at");
  CREATE INDEX "_posts_v_version_version_image_idx" ON "_posts_v" USING btree ("version_image_id");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "stories_published_at_idx" ON "stories" USING btree ("published_at");
  CREATE INDEX "_stories_v_version_version_published_at_idx" ON "_stories_v" USING btree ("version_published_at");
  CREATE INDEX "_stories_v_snapshot_idx" ON "_stories_v" USING btree ("snapshot");
  CREATE INDEX "_stories_v_published_locale_idx" ON "_stories_v" USING btree ("published_locale");
  CREATE INDEX "payload_locked_documents_rels_gallery_id_idx" ON "payload_locked_documents_rels" USING btree ("gallery_id");
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "title";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "content";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "excerpt";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "language";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "slug";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "featured_image_id";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "path";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "meta_title";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "meta_description";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "meta_image_id";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_title";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_content";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_excerpt";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_language";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_slug";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_featured_image_id";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_path";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_meta_title";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_meta_description";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_meta_image_id";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "title";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "content";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "excerpt";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "language";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "slug";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "featured_image_id";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "path";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "meta_title";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "meta_description";
  ALTER TABLE "stories" DROP COLUMN IF EXISTS "meta_image_id";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_title";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_content";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_excerpt";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_language";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_slug";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_featured_image_id";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_path";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_meta_title";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_meta_description";
  ALTER TABLE "_stories_v" DROP COLUMN IF EXISTS "version_meta_image_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "pages_id";
  DROP TYPE "public"."enum_pages_language";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_language";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_posts_language";
  DROP TYPE "public"."enum__posts_v_version_language";
  DROP TYPE "public"."enum_stories_language";
  DROP TYPE "public"."enum__stories_v_version_language";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_language" AS ENUM('he', 'en');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_language" AS ENUM('he', 'en');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_posts_language" AS ENUM('he', 'en');
  CREATE TYPE "public"."enum__posts_v_version_language" AS ENUM('he', 'en');
  CREATE TYPE "public"."enum_stories_language" AS ENUM('he', 'en');
  CREATE TYPE "public"."enum__stories_v_version_language" AS ENUM('he', 'en');
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"html" varchar,
  	"js" varchar,
  	"language" "enum_pages_language" DEFAULT 'he',
  	"slug" varchar,
  	"is_home" boolean,
  	"translation_id" integer,
  	"path" varchar,
  	"wp_id" numeric,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_html" varchar,
  	"version_js" varchar,
  	"version_language" "enum__pages_v_version_language" DEFAULT 'he',
  	"version_slug" varchar,
  	"version_is_home" boolean,
  	"version_translation_id" integer,
  	"version_path" varchar,
  	"version_wp_id" numeric,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_he" varchar,
  	"footer_he" varchar,
  	"header_en" varchar,
  	"footer_en" varchar,
  	"template_js" varchar,
  	"head_code" varchar,
  	"body_code" varchar,
  	"site_name_he" varchar,
  	"site_name_en" varchar,
  	"default_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "stories_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_stories_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gallery_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "stories_locales" CASCADE;
  DROP TABLE "_stories_v_locales" CASCADE;
  DROP TABLE "gallery" CASCADE;
  DROP TABLE "gallery_locales" CASCADE;
  ALTER TABLE "posts" DROP CONSTRAINT "posts_image_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_image_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_gallery_fk";
  
  DROP INDEX "posts_published_at_idx";
  DROP INDEX "posts_image_idx";
  DROP INDEX "_posts_v_version_version_published_at_idx";
  DROP INDEX "_posts_v_version_version_image_idx";
  DROP INDEX "_posts_v_snapshot_idx";
  DROP INDEX "_posts_v_published_locale_idx";
  DROP INDEX "stories_published_at_idx";
  DROP INDEX "_stories_v_version_version_published_at_idx";
  DROP INDEX "_stories_v_snapshot_idx";
  DROP INDEX "_stories_v_published_locale_idx";
  DROP INDEX "payload_locked_documents_rels_gallery_id_idx";
  ALTER TABLE "posts" ADD COLUMN "title" varchar;
  ALTER TABLE "posts" ADD COLUMN "content" jsonb;
  ALTER TABLE "posts" ADD COLUMN "excerpt" varchar;
  ALTER TABLE "posts" ADD COLUMN "language" "enum_posts_language" DEFAULT 'he';
  ALTER TABLE "posts" ADD COLUMN "slug" varchar;
  ALTER TABLE "posts" ADD COLUMN "featured_image_id" integer;
  ALTER TABLE "posts" ADD COLUMN "path" varchar;
  ALTER TABLE "posts" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "posts" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "posts" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_title" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_content" jsonb;
  ALTER TABLE "_posts_v" ADD COLUMN "version_excerpt" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_language" "enum__posts_v_version_language" DEFAULT 'he';
  ALTER TABLE "_posts_v" ADD COLUMN "version_slug" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_featured_image_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_path" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_meta_title" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_meta_description" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_meta_image_id" integer;
  ALTER TABLE "stories" ADD COLUMN "title" varchar;
  ALTER TABLE "stories" ADD COLUMN "content" jsonb;
  ALTER TABLE "stories" ADD COLUMN "excerpt" varchar;
  ALTER TABLE "stories" ADD COLUMN "language" "enum_stories_language" DEFAULT 'he';
  ALTER TABLE "stories" ADD COLUMN "slug" varchar;
  ALTER TABLE "stories" ADD COLUMN "featured_image_id" integer;
  ALTER TABLE "stories" ADD COLUMN "path" varchar;
  ALTER TABLE "stories" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "stories" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "stories" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "_stories_v" ADD COLUMN "version_title" varchar;
  ALTER TABLE "_stories_v" ADD COLUMN "version_content" jsonb;
  ALTER TABLE "_stories_v" ADD COLUMN "version_excerpt" varchar;
  ALTER TABLE "_stories_v" ADD COLUMN "version_language" "enum__stories_v_version_language" DEFAULT 'he';
  ALTER TABLE "_stories_v" ADD COLUMN "version_slug" varchar;
  ALTER TABLE "_stories_v" ADD COLUMN "version_featured_image_id" integer;
  ALTER TABLE "_stories_v" ADD COLUMN "version_path" varchar;
  ALTER TABLE "_stories_v" ADD COLUMN "version_meta_title" varchar;
  ALTER TABLE "_stories_v" ADD COLUMN "version_meta_description" varchar;
  ALTER TABLE "_stories_v" ADD COLUMN "version_meta_image_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_translation_id_pages_id_fk" FOREIGN KEY ("translation_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_translation_id_pages_id_fk" FOREIGN KEY ("version_translation_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_image_id_media_id_fk" FOREIGN KEY ("default_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_language_idx" ON "pages" USING btree ("language");
  CREATE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_translation_idx" ON "pages" USING btree ("translation_id");
  CREATE UNIQUE INDEX "pages_path_idx" ON "pages" USING btree ("path");
  CREATE INDEX "pages_wp_id_idx" ON "pages" USING btree ("wp_id");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_language_idx" ON "_pages_v" USING btree ("version_language");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_translation_idx" ON "_pages_v" USING btree ("version_translation_id");
  CREATE INDEX "_pages_v_version_version_path_idx" ON "_pages_v" USING btree ("version_path");
  CREATE INDEX "_pages_v_version_version_wp_id_idx" ON "_pages_v" USING btree ("version_wp_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "site_settings_default_image_idx" ON "site_settings" USING btree ("default_image_id");
  ALTER TABLE "posts" ADD CONSTRAINT "posts_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "stories" ADD CONSTRAINT "stories_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "stories" ADD CONSTRAINT "stories_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stories_v" ADD CONSTRAINT "_stories_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stories_v" ADD CONSTRAINT "_stories_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_language_idx" ON "posts" USING btree ("language");
  CREATE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_featured_image_idx" ON "posts" USING btree ("featured_image_id");
  CREATE UNIQUE INDEX "posts_path_idx" ON "posts" USING btree ("path");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE INDEX "_posts_v_version_version_language_idx" ON "_posts_v" USING btree ("version_language");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_featured_image_idx" ON "_posts_v" USING btree ("version_featured_image_id");
  CREATE INDEX "_posts_v_version_version_path_idx" ON "_posts_v" USING btree ("version_path");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "stories_language_idx" ON "stories" USING btree ("language");
  CREATE INDEX "stories_slug_idx" ON "stories" USING btree ("slug");
  CREATE INDEX "stories_featured_image_idx" ON "stories" USING btree ("featured_image_id");
  CREATE UNIQUE INDEX "stories_path_idx" ON "stories" USING btree ("path");
  CREATE INDEX "stories_meta_meta_image_idx" ON "stories" USING btree ("meta_image_id");
  CREATE INDEX "_stories_v_version_version_language_idx" ON "_stories_v" USING btree ("version_language");
  CREATE INDEX "_stories_v_version_version_slug_idx" ON "_stories_v" USING btree ("version_slug");
  CREATE INDEX "_stories_v_version_version_featured_image_idx" ON "_stories_v" USING btree ("version_featured_image_id");
  CREATE INDEX "_stories_v_version_version_path_idx" ON "_stories_v" USING btree ("version_path");
  CREATE INDEX "_stories_v_version_meta_version_meta_image_idx" ON "_stories_v" USING btree ("version_meta_image_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  ALTER TABLE "posts" DROP COLUMN "category";
  ALTER TABLE "posts" DROP COLUMN "image_id";
  ALTER TABLE "posts" DROP COLUMN "pinned";
  ALTER TABLE "_posts_v" DROP COLUMN "version_category";
  ALTER TABLE "_posts_v" DROP COLUMN "version_image_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_pinned";
  ALTER TABLE "_posts_v" DROP COLUMN "snapshot";
  ALTER TABLE "_posts_v" DROP COLUMN "published_locale";
  ALTER TABLE "stories" DROP COLUMN "category";
  ALTER TABLE "stories" DROP COLUMN "on_home";
  ALTER TABLE "_stories_v" DROP COLUMN "version_category";
  ALTER TABLE "_stories_v" DROP COLUMN "version_on_home";
  ALTER TABLE "_stories_v" DROP COLUMN "snapshot";
  ALTER TABLE "_stories_v" DROP COLUMN "published_locale";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "gallery_id";
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_posts_category";
  DROP TYPE "public"."enum__posts_v_version_category";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_stories_category";
  DROP TYPE "public"."enum__stories_v_version_category";
  DROP TYPE "public"."enum__stories_v_published_locale";
  DROP TYPE "public"."enum_gallery_category";`)
}
