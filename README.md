# Portfolio

Portofolio pribadi dinamis — Next.js (App Router) + Payload CMS + Tailwind CSS v4 + shadcn/ui.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Components, ISR)
- **Styling:** Tailwind CSS v4 + shadcn/ui (radix), dark/light mode via `next-themes`
- **Animasi:** Framer Motion
- **CMS:** Payload CMS 3 (Local API terintegrasi dalam Next.js)
- **Database:** PostgreSQL di [Supabase](https://supabase.com) (transaction pooler + pgbouncer)
- **Media storage:** Supabase Storage via S3 protocol
- **Email:** Gmail SMTP (App Password)
- **Hosting:** Vercel
- **Package manager:** pnpm

## Struktur

```
src/
  app/
    (frontend)/        # Halaman publik (layout, page, loading, not-found)
    (payload)/         # Admin panel & REST API Payload
    globals.css        # Tailwind + design tokens
  collections/         # Skema koleksi Payload (Projects, Skills, Messages, ...)
  globals/             # Skema global Payload (Hero, SiteSettings)
  components/
    ui/                # Komponen shadcn
    site/              # Komponen khas situs (header, footer, hero, ...)
  hooks/
    revalidate.ts      # ISR invalidation saat konten berubah
    rate-limit-contact.ts  # Rate limit contact form (5/15 menit/IP)
  lib/
    get-payload.ts     # Akses Local API terpusat (React cache)
  migrations/          # Migrasi Postgres (workflow murni migrasi, tanpa dev push)
  payload.config.ts
```

## Development

```bash
pnpm install
cp .env.example .env   # isi kredensial (lihat bagian Setup di bawah)
pnpm migrate           # sinkron schema ke database
pnpm dev               # http://localhost:3000
```

- Admin panel: `http://localhost:3000/admin` — buat user admin pertama lewat form first-run
- Setelah mengubah skema koleksi/global:
  ```bash
  pnpm migrate:create <nama_perubahan>   # generate migration
  pnpm migrate                            # apply
  ```

## Scripts

| Command | Fungsi |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm migrate` | Apply migration ke database |
| `pnpm migrate:create <nama>` | Generate migration dari perubahan skema |
| `pnpm generate:types` | Regenerate `payload-types.ts` |
| `pnpm lint` | ESLint |
| `pnpm build` | Production build |
| `pnpm test:int` | Integration tests (vitest) |
| `pnpm test:e2e` | E2E tests (playwright) |

---

# Production Setup

## 1. Supabase (database + media storage)

1. Buat project di [supabase.com](https://supabase.com)
2. **Database URI**: Project Settings → Connect → tab *Transaction pooler* (port 6543) → tambahkan `?pgbouncer=true` di akhir URI → isi ke `DATABASE_URI`
3. **Bucket media**: menu Storage → New bucket → nama `media` (private boleh — file disajikan lewat `/api/media/file`)
4. **S3 keys**: Project Settings → Storage → S3 Access Keys → Create new key → isi `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_ENDPOINT`, `S3_REGION` (terlihat di halaman yang sama)

### SSL ketat (opsional tapi direkomendasikan)
Supabase pooler memakai CA internal — unduh dari Project Settings → Database → SSL Configuration → Download certificate, simpan sebagai `certs/supabase-ca.crt`. Tanpa file ini koneksi tetap terenkripsi namun tanpa verifikasi sertifikat (ada warning di log).

> ⚠️ Jangan push schema dari lokal ke database produksi. Untuk pengembangan serius, buat project Supabase kedua khusus dev.

## 2. Gmail SMTP (email notifikasi kontak + reset password admin)

1. Aktifkan **2-Step Verification** di akun Google
2. Buat **App Password**: [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) → Mail → Other (16 karakter)
3. Isi `.env`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=emailkamu@gmail.com
   SMTP_PASS=<app password>
   SMTP_FROM_ADDRESS=emailkamu@gmail.com
   CONTACT_TO_EMAIL=emailkamu@gmail.com
   ```

## 3. Deploy ke Vercel

1. Import repo di Vercel (framework: Next.js, otomatis terdeteksi)
2. Tambahkan semua env vars dari `.env.example` di Settings → Environment Variables (`NEXT_PUBLIC_SERVER_URL` = URL produksi, mis. `https://domainmu.com`)
3. Build command otomatis dari `vercel.json`: `pnpm migrate && pnpm build` — schema tersinkron tiap deploy
4. Deploy

## Fitur produksi yang sudah terpasang

- **ISR + revalidation**: halaman statis 5 menit, invalidate instan saat konten berubah di admin
- **Rate limit contact form**: 5 pesan / 15 menit / IP (tabel `contact_rate_limit`, atomic upsert)
- **Login lockout**: 5 percobaan salah → akun terkunci 10 menit
- **Security headers**: nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy
- **GraphQL dinonaktifkan** — hanya REST + Admin UI
- **Email notification**: setiap pesan kontak masuk → email ke `CONTACT_TO_EMAIL`
