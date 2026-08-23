import { sql } from '@payloadcms/db-postgres/drizzle'
import { APIError, type CollectionBeforeChangeHook } from 'payload'

const MAX_MESSAGES_PER_WINDOW = 5
const WINDOW_MINUTES = 15

/**
 * Rate limit contact form per IP — 5 pesan / 15 menit.
 * Berjalan di level collection sehingga mencakup server action DAN REST API.
 *
 * ponytail: tabel SQL sederhana via payload.db; ganti Upstash Redis jika
 * spam jadi masalah nyata atau butuh sliding window presisi.
 */
export const rateLimitContact: CollectionBeforeChangeHook = async ({ req, operation }) => {
  if (operation !== 'create') return

  // IP klien: Vercel/Proxy mengisi x-forwarded-for; fallback x-real-ip
  const forwarded = req.headers.get('x-forwarded-for') ?? ''
  const ip =
    forwarded.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown'

  // Lokal dev tanpa proxy — jangan dibatasi
  if (ip === 'unknown' || ip === '::1' || ip === '127.0.0.1') return

  try {
    // Atomic upsert + reset window dalam 1 round-trip
    const result = await req.payload.db.drizzle.execute(sql`
      INSERT INTO contact_rate_limit (ip, window_start, count)
      VALUES (${ip}, now(), 1)
      ON CONFLICT (ip) DO UPDATE SET
        count = CASE
          WHEN contact_rate_limit.window_start < now() - (${WINDOW_MINUTES} * interval '1 minute')
          THEN 1 ELSE contact_rate_limit.count + 1 END,
        window_start = CASE
          WHEN contact_rate_limit.window_start < now() - (${WINDOW_MINUTES} * interval '1 minute')
          THEN now() ELSE contact_rate_limit.window_start END
      RETURNING count;
    `)

    const count = Number((result.rows[0] as { count?: number } | undefined)?.count ?? 0)

    if (count > MAX_MESSAGES_PER_WINDOW) {
      throw new APIError(
        `Terlalu banyak pesan terkirim. Coba lagi dalam ${WINDOW_MINUTES} menit.`,
        429,
      )
    }

    // Bersih-bersih baris kadaluarsa (hemat storage, biaya murah)
    await req.payload.db.drizzle.execute(sql`
      DELETE FROM contact_rate_limit
      WHERE window_start < now() - interval '1 day';
    `)
  } catch (err) {
    // Jangan blokir pesan user gara-gara error infrastruktur rate limit,
    // KECUALI error 429 yang memang kita lempar sendiri
    if (err instanceof APIError) throw err
    req.payload.logger.error(`[rate-limit] gagal cek rate limit: ${err}`)
  }
}
