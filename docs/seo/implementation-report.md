# SEO implementation report

## 2026-12-26 pass

Status: in the working tree. **Not committed or deployed.** Baseline: `baseline-audit.md`.

### Changed

| Area | Change |
| --- | --- |
| Headings | Home, five services, about, contact and real estate H1s now open with a descriptive line; the slogan stays beneath it in the same H1 |
| Titles, descriptions | Management targets overseas owners; renovation mentions interiors, kitchens and bathrooms |
| FAQs | New questions on inspection, renovation, construction and management, built from the service list, some with a contextual link |
| Office pages | `/locations/bahria-town-karachi`, `/locations/dha-karachi`, each with its own services, preparation list, form and FAQ |
| Internal links | Footer, contact, home and about offices link to the office pages |
| Structured data | Each office `LocalBusiness` `url` now points to its page |
| Sitemap, 404 | 14 URLs, `lastmod` on the 11 whose content changed; unknown office slugs return 404 |
| Labels, email | On owner request all visible illustrative, concept, sample and photo-credit labels were removed (footer sentence included); info@rebuildgroup.net added to the footer, contact and office pages and Organization data |
| Analytics | GA4 `generate_lead`, off until an ID is set; Search Console tag from an env variable |
| Performance | Hero images use `preload` with high fetch priority; construction scan line and step text no longer shift the layout |

Visible design change: the small uppercase line above each hero headline.

Not added: BreadcrumbList (no visible breadcrumbs; removed by design), FAQ rich-result markup, ratings, prices, hours, phone.

### Verification (local production build, dummy database)

- Prettier (`src`, `scripts`), ESLint, typecheck, build: pass. No unit test suite exists.
- `validate:seo`: pass, 14 pages, 139 images.
- Headless Chrome at 390 and 1432 px on 11 pages: one H1, no horizontal overflow, hero CTA above the fold where the page has one.
- Consultation submit, answered inside the browser so nothing was stored: `generate_lead` fired once.

### Lab performance, local build before and after

| Page | Mobile LCP | Mobile CLS | Desktop CLS |
| --- | --- | --- | --- |
| `/` | 3.6 s to 3.6 s | 0.012 to 0.014 | 0.057 to 0.057 |
| construction | 1.2 s to 1.2 s | 0.079 to 0.004 | 0.069 to 0.006 |
| facility-management | 2.9 s to 2.9 s | 0.016 to 0.015 | 0.005 to 0.005 |
| other services, real estate | 1.1-1.2 s, about unchanged | under 0.02 | under 0.01 |

The priority change produced **no measurable LCP gain**. Local and production numbers are not comparable (no CDN locally). Mobile LCP on facility management (and on the home page locally, 2.0 s live) is above or near target and needs a PageSpeed run after deploy.

Trade-off not taken: the home film transfers about 10 MB in the first nine seconds on desktop. Loading fewer frames would reduce it but can make scrolling rougher; that is your call.

### Unresolved

- Indexing: needs Search Console.
- Client permission to show the "street" restaurant and other work photos.
- Both offices are presented as open to visitors; confirm.
- `/projects` says Rebuild worked on all its photographs; confirm.
- `/properties` has no internal link and stays `noindex` until a listing exists.
- Not tested: real database, real GA4 property, real devices, keyboard, Rich Results Test.

Manual actions: `search-console-setup.md`, `owner-action-checklist.md`.

## Earlier pass, 2026-12-25 (now committed and live)

Dated 2026-12-25. Site: https://www.rebuildgroup.net. Status: implemented in the working tree; **not committed or deployed**.

Scope of evidence: repository files, crawls and headless-browser lab runs of production and a local build, competitor pages, and a US-only web search tool. **No Google search-behaviour data (autocomplete, People Also Ask, Search Console, Keyword Planner), search volume, difficulty, ranking or traffic data was obtained. No field performance data exists.**

## 1. Baseline findings

Production before any change, observed 2026-12-25 (`seo-audit.md`):

- `/robots.txt` and `/sitemap.xml` returned 404; canonicals were relative.
- Unknown service, project and property slugs returned 200 on first requests.
- Service pages were blank without JavaScript.
- Titles omitted Karachi; several descriptions named Bahria Town only; no social image; one bare `Organization` in structured data.
- `/properties` was indexable, unlinked and showed only samples.
- Lab (not field): home film about 20 MB on desktop before any scroll; mobile home LCP 3.5 s; layout shift 0.30 in 1 of 3 runs on the inspection page.
- The search tool did not return the site, including for brand queries. This does not prove it is missing from Google.

## 2. Research sources

`keyword-research-sources.md` lists the pages cited in the keyword file (the repository plus competitor, portal and guide pages) and what was inaccessible (Reddit or forum accounts, one site with a certificate mismatch, one rate-limited page, PageSpeed API quota, Google Maps). `serp-analysis.md` records the queries run with the US-only tool.

## 3. Competitors

From `competitor-analysis.md` (competitor-derived; claims unverified):

| Field                        | Observed competitors                                                                    |
| ---------------------------- | --------------------------------------------------------------------------------------- |
| Inspection and valuation     | StructSure, Karvaan92, Mahir Company, ICONS Valuation, Zameen Z-Value                   |
| Renovation and interiors     | Zafiro Homes, Design Norms, K Interiors, Haris Engineers, Home Experts, Karachi Repairs |
| Construction                 | Naffees & Sons, Elite Construction, ACCO                                                |
| Overseas care and management | Wahan, Karvaan92 home care, RentEdge, Makaan in Pakistan, Time2Rent, YourSayyah         |
| Facility management          | Super Power, Feroza Enterprises, Industrial Tech, Mega, SwiftCare                       |
| Real estate                  | Zameen and Graana profiles (treat as channels)                                          |

## 4. Keywords

425 candidate phrases in 29 clusters (`keyword-intelligence.csv`): 354 English, 49 Roman Urdu, 22 Urdu; 249 competitor-derived, 176 inferred; 30 P1. Volume and difficulty are `unverified` on every row. 41 rows are for services awaiting owner confirmation.

## 5. Top 30

Editorial priority, not measured demand. Targets follow `keyword-to-page-mapping.md`.

| #   | Keyword                                            | Target                                                      | Evidence           |
| --- | -------------------------------------------------- | ----------------------------------------------------------- | ------------------ |
| 1   | property inspection Bahria Town Karachi            | `/services/property-inspection`                             | inferred           |
| 2   | pre-purchase inspection Karachi                    | `/services/property-inspection`                             | competitor-derived |
| 3   | home inspection DHA Karachi                        | `/services/property-inspection`                             | competitor-derived |
| 4   | property management for overseas Pakistanis        | `/services/property-management`                             | competitor-derived |
| 5   | manage my property in Karachi from abroad          | `/services/property-management`                             | competitor-derived |
| 6   | property management Bahria Town Karachi            | `/services/property-management`                             | inferred           |
| 7   | home care for overseas Pakistanis                  | `/services/property-management`                             | competitor-derived |
| 8   | property caretaker service Karachi                 | `/services/property-management`                             | competitor-derived |
| 9   | renovation Bahria Town Karachi                     | `/services/renovation`                                      | competitor-derived |
| 10  | villa renovation Bahria Town Karachi               | `/services/renovation`                                      | competitor-derived |
| 11  | renovation contractor Bahria Town Karachi          | `/services/renovation`                                      | competitor-derived |
| 12  | home renovation DHA Karachi                        | `/services/renovation`                                      | competitor-derived |
| 13  | home renovation services Karachi                   | `/services/renovation`                                      | competitor-derived |
| 14  | facility management company Karachi                | `/services/facility-management`                             | competitor-derived |
| 15  | janitorial services Karachi                        | `/services/facility-management`                             | competitor-derived |
| 16  | manpower supply company Karachi                    | `/services/facility-management`                             | competitor-derived |
| 17  | grey structure contractor Bahria Town Karachi      | `/services/construction`                                    | inferred           |
| 18  | house construction Bahria Town Karachi             | `/services/construction`                                    | competitor-derived |
| 19  | construction company in Bahria Town Karachi        | `/services/construction`                                    | competitor-derived |
| 20  | office renovation Karachi                          | `/services/renovation`                                      | competitor-derived |
| 21  | kitchen renovation Bahria Town Karachi             | `/services/renovation`                                      | inferred           |
| 22  | interior design Bahria Town Karachi                | `/services/renovation`                                      | competitor-derived |
| 23  | property valuation Bahria Town Karachi             | `/services/property-inspection`                             | inferred           |
| 24  | wall seepage problem Karachi                       | `/services/property-inspection`                             | competitor-derived |
| 25  | what to check before buying a house in DHA Karachi | `proposed: /guides/pre-purchase-house-inspection-checklist` | competitor-derived |
| 26  | managing property in Pakistan from abroad          | `/services/property-management`                             | competitor-derived |
| 27  | build house in Karachi from abroad                 | `/services/construction`                                    | inferred           |
| 28  | house renovation cost Karachi                      | `proposed: /guides/house-renovation-cost-karachi`           | competitor-derived |
| 29  | deewar mein seelan ka ilaj                         | `/services/property-inspection`                             | inferred           |
| 30  | rent out my house Bahria Town Karachi              | `/list-your-property`                                       | inferred           |

## 6. Pages optimized

`/`, `/about`, `/contact`, `/real-estate`, `/list-your-property`, `/properties`, `/book-consultation`, `/projects` (image alt), and the five pages under `/services/`. Canonical and social tags come from one helper for all public pages.

## 7. Pages proposed (not built)

- `/guides/pre-purchase-house-inspection-checklist`
- `/guides/house-renovation-cost-karachi`
- `/guides/house-construction-cost-karachi`

Each needs owner approval and real input (`content-calendar.md`). No overseas landing page or area pages are planned.

## 8. Issues fixed

- robots.txt, sitemap (12 URLs), absolute www canonicals, Open Graph and Twitter tags, a social image.
- Real 404 for unknown slugs; service pages readable without JavaScript.
- Structured data: Organization, WebSite, two LocalBusiness, Service. No telephone, ratings, prices or hours.
- Titles, descriptions and location wording; footer link to `/list-your-property`; portfolio alt text; heading levels.
- Public and admin forms use `method="post"`.
- Cache headers for film and images.
- After the independent review: BreadcrumbList removed; `/properties` indexing follows real listings including approved database ones; validator strengthened; stale documents corrected.

## 9. Files modified

SEO work:

- New: `src/config/site.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/proxy.ts`, `src/components/shared/json-ld.tsx`, `src/features/listings/indexability.ts`, `scripts/validate-seo.mjs`, `public/brand/og-image.jpg`, `docs/seo/`, `.claude/agents/seo-*.md`, SEO skills.
- Changed: `next.config.ts`, `package.json`, `src/app/layout.tsx`, `src/app/(site)/layout.tsx`, the public page files under `src/app/(site)/`, `src/app/api/admin/listings/[id]/route.ts`, `src/config/contact.ts`, `src/features/services/services.ts`, `work-reel.tsx`, `journey-rail.tsx`, `inquiry-form.tsx`, `listing-form.tsx`, `login-form.tsx`, `home-faq.tsx`, `home-why.tsx`, `site-footer.tsx`.

The working tree also holds the earlier production cleanup (`docs/audits/production-polish-report.md`), including deletions. Review the whole diff before committing.

## 10. Before and after

Before is production on 2026-12-25; after is the local production build.

| Item                               | Before                  | After (local)                         |
| ---------------------------------- | ----------------------- | ------------------------------------- |
| robots.txt, sitemap                | 404                     | 200, 12 URLs                          |
| Canonicals                         | relative                | absolute on www                       |
| Unknown slug, first request        | 200                     | 404                                   |
| Service content without JavaScript | hidden                  | visible                               |
| Social image                       | none                    | on public pages                       |
| `/properties`                      | indexable, samples only | `noindex` until a real listing exists |

There is no after measurement of search performance or Core Web Vitals.

### Titles (the site name suffix is added by the template unless noted)

| URL                             | Before                                               | After                                                   |
| ------------------------------- | ---------------------------------------------------- | ------------------------------------------------------- |
| `/` (no suffix)                 | Rebuild Design & Realty \| Bahria Town & DHA Karachi | Rebuild Design & Realty \| Property Services in Karachi |
| `/services/property-inspection` | Property Inspection & Assessment                     | Property Inspection in Karachi                          |
| `/services/renovation`          | Renovation, Remodeling & Interior Solutions          | Home & Office Renovation, Karachi                       |
| `/services/construction`        | Construction & Development                           | Construction Company in Karachi                         |
| `/services/property-management` | Property Management                                  | Property Management in Karachi                          |
| `/services/facility-management` | Facility Management                                  | Facility Management in Karachi                          |
| `/real-estate`                  | Real Estate                                          | Buy & Sell Property in Karachi                          |
| `/list-your-property`           | Share Your Property                                  | Sell or Rent Out Your Property                          |
| `/contact`                      | Contact Us                                           | Contact & Karachi Offices                               |

Service pages use the new `metaTitle` field in `services.ts`. The official `title`, visible H1 and JSON-LD names are unchanged.

### Descriptions

| URL        | After                                                                                                                                                       |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`        | Inspection, renovation, construction, property and facility management and real estate, coordinated by one team in Karachi. Offices in Bahria Town and DHA. |
| `/about`   | Rebuild Design & Realty, a subsidiary of NK Enterprises. Our team, how we work, sectors served and offices in Bahria Town and DHA Karachi.                  |
| `/contact` | Write to Rebuild Design & Realty about your property, or visit our Karachi offices in Bahria Town and DHA Phase VI.                                         |

On `/list-your-property`, "Rebuild Design & Realty reviews it" became "Our team reviews it" (152 characters). Other descriptions already matched the mapping and are unchanged. Built titles are now 34 to 59 characters.

### Visible copy

| Where                  | Before                  | After                                              |
| ---------------------- | ----------------------- | -------------------------------------------------- |
| Home "Why Rebuild"     | Local to Bahria Town    | Two Karachi offices                                |
| Home and contact FAQ   | in Bahria Town Karachi. | in Karachi, with offices in Bahria Town and DHA.   |
| Footer                 | in Bahria Town Karachi. | in Karachi, with offices in Bahria Town and DHA.   |
| Footer "Company" links | four navigation links   | adds "Share your property" (`/list-your-property`) |

Unchanged on purpose (owner decisions): `serviceArea` (still used on About and in the real estate FAQ), the "focus is Bahria Town" answer, and property listing and submission wording, including the Bahria Town wording in the `/list-your-property` and `/properties` descriptions.

### Forms, images and headings

- Inquiry and listing forms have `method="post"`; submission is still JSON through `fetch`. Before: a submit before hydration used GET, so field values would go into the URL. Checked in headless Chrome with JavaScript off on `/contact`, `/list-your-property` and `/services/renovation`: the URL stayed clean. That early submit reloads the page and saves nothing.
- Work slider tiles: `alt=""` became for example "Kitchen, cover photo" or "Kitchen, photo 2". No client or location claimed. The visible label sits in the same button, so screen readers hear both.
- `JourneyRail` accepts a `heading` prop that renders a screen-reader-only H2. Used on `/book-consultation` ("How a consultation works") and `/list-your-property` ("What happens after you submit"). Rail and form boxes measure the same with and without it.

## 11. Validation results

Local, final run, dummy `DATABASE_URL` with no database reachable:

| Check                           | Result                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------ |
| `eslint .`                      | pass                                                                                 |
| `next typegen && tsc --noEmit`  | pass                                                                                 |
| `next build`                    | pass; `/properties` and `/sitemap.xml` revalidate after 1 minute when the read fails |
| `prettier --check .`            | pass                                                                                 |
| `validate-seo.mjs` (port 4521)  | pass: 12 pages, 12 in sitemap, 139 image URLs                                        |
| Unknown slugs, legacy redirects | 404; 308 and 307 as before                                                           |

Validator failure proofs, using a proxy that altered responses from the built app (all exit 1): `X-Robots-Tag: noindex` on a service page; `Disallow: /services/`; a Googlebot wildcard rule blocking `/about`; all JSON-LD removed; Service JSON-LD removed; a broken image `src`; a broken `srcset` entry. The unaltered proxy passed.

`/properties` with an approved listing, using a mock database that returns one row and stores nothing: after revalidation the page showed the listing, had no `noindex` and was in the sitemap, and the validator then reported it as an orphan (no internal link). Not tested: a real database, and revalidation triggered by an admin approval.

Earlier passes checked layout overflow, heading order and JavaScript-off behaviour in headless Chrome; no browser check was repeated after this last pass, which changed no layout.

## 12. Blockers and known limits

- Past-work claim on `/projects` against the footer disclaimer: owner decision, unchanged.
- `/properties` has no internal link; once indexable the validator fails on it until a link is added.
- If the database is unreachable, `/properties` is marked `noindex` until the next successful read, and the page itself has no friendly error screen.
- A form submitted before the page finishes loading reloads and saves nothing.
- `/real-estate` and `/list-your-property` both mention selling; watch in Search Console.
- Not verifiable here: Rich Results Test, PageSpeed, social previews, Vercel headers, Google Maps profiles.

## 13. Owner actions

See `owner-action-checklist.md`: the past-work claim, business name, service confirmations, sample content, accounts (Search Console, Business Profile, analytics) and deploy approval.

## 14. Deployment readiness

**Ready for a preview deployment; not yet approved for production.** Automated checks pass. Before production: resolve the past-work claim, review the full diff, check the site in a browser and test forms and a listing approval against a real database.

## Update 2026-12-25: sample listings and projects removed (owner approved)

- Removed the 5 sample listings, 5 sample projects, both `[slug]` detail routes, their data modules and unused styles. Old sample URLs now return 404.
- `/properties` shows approved owner listings or the empty state. Its filters now use the owner-listing options (sale/rent; plot, villa, apartment, commercial).
- Verified locally: lint, typecheck, build, Prettier on src and scripts, `validate:seo`. Not verified: `/properties` with a real database, and no browser check.
- Earlier mentions of sample entries in these documents describe the state before this change.
