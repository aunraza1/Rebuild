# Rebuild Design & Realty

Public service website for Rebuild in Bahria Town Karachi, built with Next.js 16,
React 19, TypeScript and Tailwind CSS 4.

## Development

Use the package manager pinned in `package.json` and the existing pnpm lockfile.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. No application environment variables are currently required.
Google fonts are downloaded during builds; property photographs load from Unsplash.
Contact links open WhatsApp or the phone dialer; there is no booking backend.

## Project structure

- `src/app`: public home route, root layout, metadata and global styles.
- `src/features/services`: typed service content and shared service cards.
- `src/components/layout`: shared site navigation and footer.
- `src/components/shared`: shared page introduction and breadcrumbs.
- `src/config/contact.ts`: contact details and inquiry links.
- `next.config.ts`: image source allowlist and build configuration.

## Routes

- `/`: homepage
- `/services`: services overview
- `/services/[slug]`: six dedicated service detail routes using shared service content
- `/move-in-package`: package scope and planning
- `/contact`: WhatsApp and phone contact options

Unknown service URLs return the custom not-found page. Each page has its own
metadata and shares the root layout. Inquiry links open WhatsApp with a
service-specific message; quotes and booking confirmation happen directly with the team.

## Verification

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
```

Run `pnpm format` to format the project. No automated test suite is configured.

## Production

```sh
pnpm build
pnpm start
```

## Homepage motion

The homepage opens with a scroll-driven architectural study built with Three.js
and GSAP ScrollTrigger. It is an original illustrative model, not a property
listing. The 3D code loads when its section approaches the viewport and renders
on scroll and resize rather than in a continuous loop. Reduced-motion preferences
and WebGL failures retain the photograph and readable chapter content. The model
is disposed when leaving the page. Existing routes remain available in the header.

## Claude Code design workflow

Start with [design/README.md](design/README.md) and invoke `/design-orchestrator` in Claude Code.
The project includes 17 design skills, eight specialist agents, a staged architectural 3D workflow,
and resumable design/QA records. Existing engineering standards remain in AGENTS.md;
CLAUDE.md adds the creative workflow. This setup does not itself redesign the website.
