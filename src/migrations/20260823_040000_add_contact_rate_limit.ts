import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "contact_rate_limit" (
      "ip" varchar PRIMARY KEY NOT NULL,
      "window_start" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "count" integer DEFAULT 1 NOT NULL
    );
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DROP TABLE IF EXISTS "contact_rate_limit";`)
}
