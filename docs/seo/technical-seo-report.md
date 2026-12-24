# Technical SEO report and implementation plan

Evidence and baseline: [seo-audit.md](seo-audit.md) (2026-12-25). The plan below was written before implementation; see "Implementation results" at the end.

**Before starting:** wait for production-polisher to finish, then re-read every file below; it was editing several of them. APIs follow the Next 16.5.1 docs; doc paths below are under `node_modules/next/dist/docs/app/`. `cacheComponents` is on, so `dynamicParams` is not available.

## Ordered plan

### 1. Site URL and canonicals

- **New** `src/config/site.ts`: `siteUrl = 'https://www.rebuildgroup.net'`, `siteName`.
- `src/app/layout.tsx`: `metadataBase: new URL(siteUrl)`; default `openGraph` (`type: 'website'`, `siteName`, `locale: 'en_PK'`) and `twitter.card: 'summary_large_image'`.
- Docs: `api-reference/functions/generate-metadata.md` (`metadataBase`, "Merging"). Merging is shallow: a child `openGraph` replaces the parent object, so repeat shared fields through a helper in `site.ts`.

### 2. robots and sitemap

- **New** `src/app/robots.ts`: allow `/`, disallow `/api/`, point to the sitemap. Do not disallow `/admin`: crawlers must be able to read its existing `noindex`.
- **New** `src/app/sitemap.ts`: `/`, `/about`, `/contact`, `/real-estate`, `/projects`, `/book-consultation`, `/list-your-property`, plus `services.map(...)`. Include project and property detail pages only when `sample` is false. Leave `/properties` out until it has real listings. Omit `lastModified` unless there is a real date.
- Docs: `api-reference/file-conventions/metadata/robots.md`, `sitemap.md`.

### 3. Real 404 for unknown slugs

- **New** `src/proxy.ts`, matcher `['/services/:slug', '/projects/:slug', '/properties/:slug']`: when the slug is not in `services`, `projects` or `properties`, rewrite to an unmatched path so the root `not-found.tsx` is served with 404.
- `next.config.ts` redirects run before Proxy, so the legacy `/services/*` redirects keep working. Verify them anyway.
- Docs: `guides/streaming.md` ("Status codes"): with Cache Components a later `notFound()` cannot change the 200, and the docs direct request-time 404s to Proxy. `api-reference/file-conventions/proxy.md`.

### 4. Service content visible without JavaScript

- `src/app/(site)/services/[slug]/page.tsx`: make the page async, `await params`, call `notFound()` and render `<ServiceDetail>` directly, without the `<Suspense>` wrapper. `generateStaticParams` already lists all five slugs (`dynamic-routes.md`, "With Cache Components").
- Requires a build to confirm no blocking-route error. After it, check that the raw HTML has `<main class="service-page">` outside any `<div hidden>`.
- Apply the same to `projects/[slug]` and `properties/[slug]` (lower value: currently noindex).
- `/projects` and `/properties` stream because they read `searchParams`; their fallbacks already render content or a loading line. Leave as is.

### 5. Home film weight

- `src/features/home/components/film-hero.tsx`: import and create the film on first scroll, wheel, touch or key intent (the poster is already the first view). Skip when `navigator.connection?.saveData` or the effective type is 2g/3g.
- `src/features/home/components/film-frames.ts`: after the preview set, fetch full frames only in a window around the playhead instead of all 192.
- Keep native scrolling and the current visuals. Owner of this area is motion work: coordinate before editing.
- Target (lab, to be re-measured): under 1 MB transferred before first scroll.

### 6. Caching for versioned assets

- `next.config.ts`: `headers()` adding `Cache-Control: public, max-age=31536000, immutable` for `/film/v2/:path*` and `/film/v3/:path*`. Changed frames must then go to a new version folder.
- For `/images/:path*` use a shorter value (for example `max-age=2592000`), since file names are not versioned.
- Docs: `api-reference/config/next-config-js/headers.md`.

### 7. Structured data

- **New** `src/components/shared/json-ld.tsx` (escape `<` as `\u003c`; `guides/json-ld.md`).
- `src/app/layout.tsx`: `Organization` with `@id`, `url`, `logo`, `parentOrganization`, and one `HomeAndConstructionBusiness` per entry in `offices` (`src/config/contact.ts`) with `PostalAddress` (`addressLocality: Karachi`, `addressCountry: PK`) and `hasMap`. Add structured street fields to `contact.ts` rather than parsing the display string.
- `src/app/(site)/services/[slug]/page.tsx`: `Service` with `provider` referencing the organization `@id`; `areaServed` limited to Karachi (confirm with owner).
- Never include `telephone`, ratings, reviews, price range or opening hours that have not been supplied.
- `BreadcrumbList` only if visible breadcrumbs return (polisher removed the unused component). FAQ markup is not worth adding: Google limits FAQ rich results to government and health sites (_from Google's published policy, not re-checked today_).

### 8. Social images

- **New** `src/app/opengraph-image.jpg` (1200×630) and `opengraph-image.alt.txt`, built from brand assets. Do not present stock or AI imagery as Rebuild's work.
- Because service pages define their own `openGraph`, check that the image still appears there; otherwise add `images` in their metadata. Docs: `api-reference/file-conventions/metadata/opengraph-image.md`.

### 9. Titles, descriptions, location wording (with content specialist)

- Files: `src/app/layout.tsx`, `(site)/page.tsx`, `about`, `contact`, `real-estate`, `properties`, `book-consultation`, `list-your-property` pages, and `src/features/services/services.ts` (`metaDescription`).
- Aim for titles near 60 characters and descriptions near 155 (guidance, not a limit). Mention Karachi with both offices (Bahria Town and DHA). The title template adds 26 characters.
- `src/config/contact.ts` `serviceArea` is "Bahria Town Karachi" and feeds several descriptions; changing it is an owner decision.

### 10. Indexing and internal links

- `(site)/properties/page.tsx`: `robots: { index: false, follow: true }` while no real listing is published. Restore and link from `/real-estate` once there is one.
- Add a contextual link to `/list-your-property` from the footer (`src/components/layout/site-footer.tsx`).

### 11. Images, headings, layout shift

- `src/features/home/components/work-reel.tsx`: descriptive `alt` for portfolio tiles, using the folder `alt` plus position. Do not claim a location or client.
- `book-consultation/page.tsx`, `list-your-property/page.tsx`, `src/components/shared/journey-rail.tsx`: fix the H1 to H3 jump.
- Reproduce the 0.30 shift on the inspection page (`features/services/components/inspection/`).
- `priority` on `next/image` is superseded by `preload` in this version (`api-reference/components/image.md`); change only if touching those files.

## Validation after implementation

1. `npm run lint`, `npm run typecheck`, `npm run build`, Prettier check.
2. `next start` locally: `/robots.txt` and `/sitemap.xml` 200; canonicals absolute on www; `/services/x`, `/projects/x`, `/properties/x` return 404 on the **first** request; legacy redirects intact.
3. JavaScript disabled: all service pages readable.
4. Confirm the number of film requests before scrolling, and film behaviour on desktop, portrait phone and reduced motion.
5. After the owner deploys: repeat the crawl and lab baseline, run Rich Results Test and PageSpeed Insights.

## Owner actions

- Verify the domain in Google Search Console and Bing Webmaster Tools and submit the sitemap.
- Confirm or create a Google Business Profile for each office.
- Check Vercel for an indexable `*.vercel.app` alias; optionally redirect the http apex straight to www.
- Decide whether to remove the unused assets in `public/`.

## Implementation results (2026-12-25)

Built on top of the production-polisher's uncommitted changes. Nothing was committed or deployed. All figures are lab checks on a local production build with a dummy `DATABASE_URL`; there is no field data.

**Baseline before editing:** lint, typecheck and build passed, as the polish report states. Prettier warnings were only in `docs/seo/`.

### Done

- `src/config/site.ts`: canonical origin and one `pageMetadata` helper (canonical, Open Graph, Twitter). `metadataBase` in the root layout.
- `src/app/robots.ts`, `src/app/sitemap.ts` (12 URLs; no sample, admin or API routes).
- `src/proxy.ts`: unknown service, project and property slugs return 404 on the first request.
- Service pages render without the Suspense wrapper, so the content is in the prerendered HTML.
- Descriptions name both offices, except where the content is Bahria Town only (property listings, listing submission) or already says Karachi (facility management). Only `metaDescription` changed in `services.ts`.
- `public/brand/og-image.jpg` (1200x630), made from the brand logo and text only.
- JSON-LD: Organization, WebSite and two LocalBusiness entries on public pages; Service on service pages (BreadcrumbList was removed: no visible breadcrumb, mapping decision 10). No telephone, hours, coordinates, ratings or `areaServed`. `contact.ts` gained `id` and `street` per office.
- `/properties` is `noindex` and out of the sitemap unless a non-sample listing exists in code or an approved owner listing is in the database (`src/features/listings/indexability.ts`: `use cache`, tag `public-listings`, revalidated when an admin changes a status; hourly otherwise, about a minute after a failed read). If the database cannot be read the page is treated as sample-only.
- Cache headers: `/film/v2`, `/film/v3` one year immutable; `/images` one day with stale-while-revalidate.
- `scripts/validate-seo.mjs` and `validate:seo` script. It also fails on an `X-Robots-Tag` noindex, a robots.txt rule blocking a sitemap URL, missing expected JSON-LD and broken images.

### Validation

- ESLint, `next typegen && tsc --noEmit`, `next build`: pass.
- `validate-seo.mjs`: pass (12 pages, 12 in sitemap).
- Unknown slugs 404; legacy redirects unchanged.
- Headless Chrome at 1440 and 390: one visible H1 and no horizontal overflow on 15 routes; client navigation from home to a service page works; service page readable with JavaScript off. Only console noise: the existing GSAP "target not found" warning, and the expected 404 for the unknown slug. No before/after pixel comparison was made.

### Not done

- Home film loading: deferring or windowing frames would change what visitors see (poster or low-resolution frames for longer), so it was left alone.
- Without JavaScript, service pages show only the logo and consultation button in the header; the full menu streams in (existing `NavFallback` behaviour). Footer links remain.
- Inspection page layout shift (seen in 1 of 3 lab runs on production): not reproduced or changed.
- `serviceArea` in `contact.ts` is still "Bahria Town Karachi" and appears in visible copy (About, Real Estate FAQ).
- No internal link points to `/properties`. Once it becomes indexable the validator will report it as an orphan; adding a link is a navigation decision.
- Not verifiable locally: a real database, the admin approval revalidation, Rich Results Test, PageSpeed, social preview rendering, headers on Vercel.

Service titles, image alt wording, the H1 to H3 heading jump and the footer link to `/list-your-property`, listed here earlier, were done in the content pass (`implementation-report.md`).
