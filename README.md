# Portfolio

Portofolio pribadi dinamis — Next.js (App Router) + Payload CMS (Local API) + Tailwind CSS v4 + shadcn/ui.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Components)
- **Styling:** Tailwind CSS v4 + shadcn/ui (radix), dark/light mode via `next-themes`
- **Animasi:** Framer Motion
- **CMS:** Payload CMS 3 (Local API terintegrasi dalam Next.js)
- **Database:** SQLite (`file:./portfolio.db`)
- **Package manager:** pnpm

## Struktur

```
src/
  app/
    (frontend)/        # Halaman publik (layout + page)
    (payload)/         # Admin panel & REST API Payload
    globals.css        # Tailwind + design tokens
  components/
    ui/                # Komponen shadcn
    site/              # Komponen khas situs (header, footer, hero, ...)
  collections/         # Skema koleksi Payload (Projects, Skills, ...)
  globals/             # Skema global Payload (Hero, SiteSettings)
  lib/
    get-payload.ts     # Akses Local API terpusat (React cache)
    utils.ts           # cn() helper shadcn
  payload.config.ts
  payload-types.ts     # Generated types (jangan edit manual)
```

## Development

```bash
pnpm install          # install dependencies
cp .env.example .env  # atur PAYLOAD_SECRET & DATABASE_URI
pnpm dev              # http://localhost:3000
pnpm seed             # isi data awal (hero, projects, skills, experiences)
```

- Admin panel: `http://localhost:3000/admin`
- Buat user admin pertama dari halaman admin (atau gunakan test helper)

## Scripts

| Command | Fungsi |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm seed` | Seed data awal |
| `pnpm generate:types` | Regenerate `payload-types.ts` setelah ubah skema |
| `pnpm lint` | ESLint |
| `pnpm build` | Production build |
| `pnpm test:int` | Integration tests (vitest) |
| `pnpm test:e2e` | E2E tests (playwright) |

## Skema CMS

- **Globals:** `SiteSettings` (title, description, socialLinks), `Hero` (greeting, role, shortDescription, isAvailableForWork, profileImage)
- **Collections:** `Projects`, `Skills`, `Experiences`, `Messages`, `Media`, `Users`
