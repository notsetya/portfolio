import fs from 'fs'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Projects } from './collections/Projects'
import { Skills } from './collections/Skills'
import { Experiences } from './collections/Experiences'
import { Messages } from './collections/Messages'
import { Hero } from './globals/Hero'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * SSL untuk koneksi Postgres:
 * - Jika sertifikat CA Supabase tersedia di certs/supabase-ca.crt → verifikasi ketat
 * - Jika tidak (atau DATABASE_SSL=false) → koneksi tetap terenkripsi tanpa verifikasi
 * Unduh CA: Supabase Dashboard → Project Settings → Database → SSL Configuration
 */
const resolveSsl = (): { ca?: string; rejectUnauthorized: boolean } | undefined => {
  if (process.env.DATABASE_SSL === 'false' || !process.env.DATABASE_URI?.includes('supabase')) {
    return undefined
  }

  const caPath = path.resolve(dirname, '../certs/supabase-ca.crt')
  if (fs.existsSync(caPath)) {
    return { ca: fs.readFileSync(caPath, 'utf8'), rejectUnauthorized: true }
  }

  console.warn(
    '[db] certs/supabase-ca.crt tidak ditemukan — SSL berjalan tanpa verifikasi sertifikat. ' +
      'Unduh CA dari Supabase Dashboard → Database → SSL Configuration untuk keamanan penuh.',
  )
  return { rejectUnauthorized: false }
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Projects, Skills, Experiences, Messages],
  globals: [Hero, SiteSettings],
  editor: lexicalEditor(),
  // GraphQL tidak dipakai portfolio — kurangi attack surface
  graphQL: { disable: true },
  email: nodemailerAdapter({
    defaultFromAddress: process.env.SMTP_FROM_ADDRESS || 'onboarding@resend.dev',
    defaultFromName: process.env.SMTP_FROM_NAME || 'Portfolio',
    transportOptions: {
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      ...(process.env.SMTP_USER && process.env.SMTP_PASS
        ? {
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            },
          }
        : {}),
    },
  }),
  plugins: [
    ...(process.env.S3_BUCKET
      ? [
          s3Storage({
            collections: {
              media: {
                prefix: 'media',
              },
            },
            bucket: process.env.S3_BUCKET,
            config: {
              forcePathStyle: true,
              credentials: {
                accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
                secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
              },
              region: process.env.S3_REGION || '',
              endpoint: process.env.S3_ENDPOINT || '',
            },
          }),
        ]
      : []),
  ],
  secret: process.env.PAYLOAD_SECRET || (() => { throw new Error('PAYLOAD_SECRET is required') })() as string,
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    // Workflow murni migrasi — dev tidak auto-push schema ke database
    push: false,
    pool: {
      connectionString: process.env.DATABASE_URI || '',
      ssl: resolveSsl(),
    },
  }),
  sharp,
})
