import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "users" (
      "id" serial PRIMARY KEY NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "email" varchar NOT NULL,
      "reset_password_token" varchar,
      "reset_password_expiration" timestamp(3) with time zone,
      "salt" varchar,
      "hash" varchar,
      "login_attempts" numeric DEFAULT 0,
      "lock_until" timestamp(3) with time zone
    );
    CREATE UNIQUE INDEX IF NOT EXISTS "users_email_idx" ON "users" ("email");
    CREATE INDEX IF NOT EXISTS "users_updated_at_idx" ON "users" ("updated_at");
    CREATE INDEX IF NOT EXISTS "users_created_at_idx" ON "users" ("created_at");

    CREATE TABLE IF NOT EXISTS "users_sessions" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "created_at" timestamp(3) with time zone,
      "expires_at" timestamp(3) with time zone NOT NULL,
      CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "users"("id") ON DELETE cascade
    );
    CREATE INDEX IF NOT EXISTS "users_sessions_order_idx" ON "users_sessions" ("_order");
    CREATE INDEX IF NOT EXISTS "users_sessions_parent_id_idx" ON "users_sessions" ("_parent_id");

    CREATE TABLE IF NOT EXISTS "media" (
      "id" serial PRIMARY KEY NOT NULL,
      "alt" varchar NOT NULL,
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
    CREATE INDEX IF NOT EXISTS "media_updated_at_idx" ON "media" ("updated_at");
    CREATE INDEX IF NOT EXISTS "media_created_at_idx" ON "media" ("created_at");
    CREATE UNIQUE INDEX IF NOT EXISTS "media_filename_idx" ON "media" ("filename");

    CREATE TABLE IF NOT EXISTS "skills" (
      "id" serial PRIMARY KEY NOT NULL,
      "name" varchar NOT NULL,
      "category" varchar NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );
    CREATE INDEX IF NOT EXISTS "skills_updated_at_idx" ON "skills" ("updated_at");
    CREATE INDEX IF NOT EXISTS "skills_created_at_idx" ON "skills" ("created_at");

    CREATE TABLE IF NOT EXISTS "projects" (
      "id" serial PRIMARY KEY NOT NULL,
      "title" varchar NOT NULL,
      "slug" varchar NOT NULL,
      "description" jsonb NOT NULL,
      "repo_url" varchar,
      "live_demo_url" varchar,
      "is_featured" boolean DEFAULT false,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );
    CREATE INDEX IF NOT EXISTS "projects_updated_at_idx" ON "projects" ("updated_at");
    CREATE INDEX IF NOT EXISTS "projects_created_at_idx" ON "projects" ("created_at");
    CREATE UNIQUE INDEX IF NOT EXISTS "projects_slug_idx" ON "projects" ("slug");

    CREATE TABLE IF NOT EXISTS "projects_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "skills_id" integer,
      CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "projects"("id") ON DELETE cascade,
      CONSTRAINT "projects_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "skills"("id") ON DELETE cascade
    );
    CREATE INDEX IF NOT EXISTS "projects_rels_order_idx" ON "projects_rels" ("order");
    CREATE INDEX IF NOT EXISTS "projects_rels_parent_idx" ON "projects_rels" ("parent_id");
    CREATE INDEX IF NOT EXISTS "projects_rels_path_idx" ON "projects_rels" ("path");

    CREATE TABLE IF NOT EXISTS "experiences" (
      "id" serial PRIMARY KEY NOT NULL,
      "role" varchar NOT NULL,
      "company" varchar NOT NULL,
      "start_date" timestamp(3) with time zone NOT NULL,
      "end_date" timestamp(3) with time zone,
      "is_current_job" boolean DEFAULT false,
      "description" varchar NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );
    CREATE INDEX IF NOT EXISTS "experiences_updated_at_idx" ON "experiences" ("updated_at");
    CREATE INDEX IF NOT EXISTS "experiences_created_at_idx" ON "experiences" ("created_at");

    CREATE TABLE IF NOT EXISTS "messages" (
      "id" serial PRIMARY KEY NOT NULL,
      "name" varchar NOT NULL,
      "email" varchar NOT NULL,
      "message" varchar NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );
    CREATE INDEX IF NOT EXISTS "messages_updated_at_idx" ON "messages" ("updated_at");
    CREATE INDEX IF NOT EXISTS "messages_created_at_idx" ON "messages" ("created_at");

    CREATE TABLE IF NOT EXISTS "hero" (
      "id" serial PRIMARY KEY NOT NULL,
      "greeting" varchar DEFAULT 'Hello — I am',
      "role" varchar NOT NULL,
      "short_description" varchar NOT NULL,
      "is_available_for_work" boolean DEFAULT true,
      "updated_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone
    );

    CREATE TABLE IF NOT EXISTS "payload_locked_documents" (
      "id" serial PRIMARY KEY NOT NULL,
      "global_slug" varchar,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "payload_preferences" (
      "id" serial PRIMARY KEY NOT NULL,
      "key" varchar,
      "value" jsonb,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP TABLE IF EXISTS "payload_preferences" CASCADE;
    DROP TABLE IF EXISTS "payload_locked_documents" CASCADE;
    DROP TABLE IF EXISTS "hero" CASCADE;
    DROP TABLE IF EXISTS "messages" CASCADE;
    DROP TABLE IF EXISTS "experiences" CASCADE;
    DROP TABLE IF EXISTS "projects_rels" CASCADE;
    DROP TABLE IF EXISTS "projects" CASCADE;
    DROP TABLE IF EXISTS "skills" CASCADE;
    DROP TABLE IF EXISTS "media" CASCADE;
    DROP TABLE IF EXISTS "users_sessions" CASCADE;
    DROP TABLE IF EXISTS "users" CASCADE;
  `)
}
