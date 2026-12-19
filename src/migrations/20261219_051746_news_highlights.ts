import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "posts_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "_posts_v_version_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "posts" ADD COLUMN "event_date" timestamp(3) with time zone;
  ALTER TABLE "_posts_v" ADD COLUMN "version_event_date" timestamp(3) with time zone;
  ALTER TABLE "posts_highlights" ADD CONSTRAINT "posts_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_highlights" ADD CONSTRAINT "_posts_v_version_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_highlights_order_idx" ON "posts_highlights" USING btree ("_order");
  CREATE INDEX "posts_highlights_parent_id_idx" ON "posts_highlights" USING btree ("_parent_id");
  CREATE INDEX "posts_highlights_locale_idx" ON "posts_highlights" USING btree ("_locale");
  CREATE INDEX "_posts_v_version_highlights_order_idx" ON "_posts_v_version_highlights" USING btree ("_order");
  CREATE INDEX "_posts_v_version_highlights_parent_id_idx" ON "_posts_v_version_highlights" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_version_highlights_locale_idx" ON "_posts_v_version_highlights" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "posts_highlights" CASCADE;
  DROP TABLE "_posts_v_version_highlights" CASCADE;
  ALTER TABLE "posts" DROP COLUMN "event_date";
  ALTER TABLE "_posts_v" DROP COLUMN "version_event_date";`)
}
