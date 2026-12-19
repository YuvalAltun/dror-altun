import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "posts_wp_id_idx";
  DROP INDEX "_posts_v_version_version_wp_id_idx";
  DROP INDEX "stories_wp_id_idx";
  DROP INDEX "_stories_v_version_version_wp_id_idx";
  DROP INDEX "media_wp_path_idx";
  ALTER TABLE "media" RENAME COLUMN "wp_path" TO "legacy_path";
  CREATE INDEX "media_legacy_path_idx" ON "media" USING btree ("legacy_path");
  ALTER TABLE "posts" DROP COLUMN "wp_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_wp_id";
  ALTER TABLE "stories" DROP COLUMN "wp_id";
  ALTER TABLE "_stories_v" DROP COLUMN "version_wp_id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "media_legacy_path_idx";
  ALTER TABLE "posts" ADD COLUMN "wp_id" numeric;
  ALTER TABLE "_posts_v" ADD COLUMN "version_wp_id" numeric;
  ALTER TABLE "stories" ADD COLUMN "wp_id" numeric;
  ALTER TABLE "_stories_v" ADD COLUMN "version_wp_id" numeric;
  ALTER TABLE "media" RENAME COLUMN "legacy_path" TO "wp_path";
  CREATE INDEX "posts_wp_id_idx" ON "posts" USING btree ("wp_id");
  CREATE INDEX "_posts_v_version_version_wp_id_idx" ON "_posts_v" USING btree ("version_wp_id");
  CREATE INDEX "stories_wp_id_idx" ON "stories" USING btree ("wp_id");
  CREATE INDEX "_stories_v_version_version_wp_id_idx" ON "_stories_v" USING btree ("version_wp_id");
  CREATE INDEX "media_wp_path_idx" ON "media" USING btree ("wp_path");
`)
}
