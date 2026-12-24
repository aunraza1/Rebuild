# Rebuild Design & Realty

Website and lead portal for Rebuild Design & Realty, a property services company in Bahria Town
Karachi. Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4, with Drizzle ORM on
Postgres and Vercel Blob for listing photos.

## Development

Use the package manager pinned in `package.json` and the pnpm lockfile.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000.

### Environment

Copy `.env.example` to `.env.local` and fill in the values.

| Variable                | Needed for                                            |
| ----------------------- | ----------------------------------------------------- |
| `DATABASE_URL`          | Forms, admin portal, owner listings on `/properties`  |
| `BLOB_READ_WRITE_TOKEN` | Listing photo upload and viewing photos in the portal |

Fonts are downloaded from Google during builds. All photographs are served from `public/`.

### Database and admin accounts

```sh
pnpm db:migrate
ADMIN_PASSWORD='…' pnpm admin:create <email> "<Full name>"
```

Run `pnpm db:generate` after changing `src/lib/server/db/schema.ts`.

## Project structure

- `src/app/(site)`: public pages.
- `src/app/admin`: lead and listing portal (not indexed).
- `src/app/api`: JSON Route Handlers used by every form.
- `src/features`: domain content and components (services, home, listings, leads, projects, team).
- `src/components`: site navigation, footer and shared sections.
- `src/config`: offices, navigation and the photo register with licence credits.
- `src/lib/server`: database, authentication and HTTP helpers.
- `next.config.ts`: redirects from retired URLs and build configuration.

## Routes

- `/`, `/about`, `/contact`, `/book-consultation`
- `/services/[slug]`: property inspection, renovation, construction, property management and
  facility management. `/services` redirects to the homepage.
- `/real-estate`, `/properties`, `/properties/[slug]`, `/list-your-property`
- `/projects`, `/projects/[slug]`
- `/admin/login`, `/admin/leads`, `/admin/listings`

Forms save to the database and appear in the admin portal. Offices are listed with Google Maps
links; the site does not show a phone number or offer calendar booking.

## Homepage film

The homepage opens with a scroll-linked villa film drawn to a canvas from WebP frames in
`public/film/`. It is illustrative, AI-generated concept footage, not a Rebuild project or a
listing. Reduced-motion users and load failures keep the still poster.

## Checks

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
```

No automated test suite is configured.

## Design workflow

Design records and the Claude Code workflow are described in [design/README.md](design/README.md).
Engineering standards are in [AGENTS.md](AGENTS.md).
