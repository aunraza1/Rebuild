# SEO quality review

Independent review of the uncommitted changes, 2026-12-25. No source was changed. No commit, push, deploy or database write.

## Verdict

No blocker found in the SEO code. Lint, typecheck, build and the validator pass, and the status codes, canonicals and sitemap behave as reported. No Critical or High defect was found. Five Medium items should be decided or fixed before the work is treated as complete.

## Findings

### Medium

**M1. BreadcrumbList describes a breadcrumb that visitors cannot see.**
`src/app/(site)/services/[slug]/page.tsx` (`structuredData`) emits `BreadcrumbList` on all five service pages. The served HTML of `/services/property-inspection` has no breadcrumb element, and `components/shared/breadcrumbs.tsx` is deleted. Google's structured data guidelines ask for markup to match visible content (from published guidance, not re-checked today). It also contradicts decision 10 in `keyword-to-page-mapping.md`: "Deferred ... markup should match visible UI". Remove the markup or add a visible breadcrumb.

**M2. Approved owner listings would not be indexable or discoverable.**
`src/config/site.ts` derives `indexPropertyList` only from the sample array in `properties.ts`. It drives both `robots` on `/properties` and the sitemap. Listings approved in the database appear on `/properties` (the admin page says "Live on /properties"), but the page stays `noindex, follow` and out of the sitemap. The validator crawl also found no internal link to `/properties`: it saw 12 internal paths, all of them sitemap URLs. The implementation is recorded in `technical-seo-report.md`, but nothing will prompt anyone to change it. Not reproduced with a database; inferred from source.

**M3. Past-work claim conflicts with the footer, and is now in a search description.**
`/projects` description: "Photographs of ... that Rebuild Design & Realty has worked on." The footer on the same page (`site-footer.tsx:55`) says photography and 3D visuals are "not ... completed client projects". `work-photos.ts:1` says the photographs were supplied by Rebuild. The owner must confirm which is true before deploy. This is listed in the reports as open.

**M4. The validator passes on several real indexing defects.**
Tested with a local forwarding proxy that altered responses, without editing source. Exit code 1 (caught): duplicate title, missing canonical, meta noindex, missing alt, telephone in JSON-LD, `tel:` link, soft 404, broken internal link, two H1s, unparsable JSON-LD. Exit code 0 (missed):

| Injected defect                                          | Result |
| -------------------------------------------------------- | ------ |
| `X-Robots-Tag: noindex` header on `/services/renovation` | passed |
| `Disallow: /services/` added to `robots.txt`             | passed |
| All JSON-LD removed from every page                      | passed |
| Broken image `src` on `/`                                | passed |

`scripts/validate-seo.mjs` checks only the meta tag for noindex, only `Disallow: /` in robots, and never requires JSON-LD to exist.

**M5. The SEO documents contradict each other and the code.**

- `seo-strategy.md`, "Baseline" and "Deployment readiness": "No SEO change has been implemented" and "Nothing is implemented". "Blockers" says the forms have no `method`. All are now false.
- `technical-seo-report.md`, "Not done": lists service titles, image alt, the H1 to H3 jump and the footer link to `/list-your-property`. `implementation-report.md` records them as done, and they are in the diff.
- `implementation-report.md`, "Left for later": the admin login form has no `method`. It now has `method="post"` (`login-form.tsx:30`).
- `keyword-opportunities.md` still targets `proposed: /overseas-property-management` and recommends building it. The mapping file rejects that page, although it states it supersedes only other files' target columns.
- `seo-progress.md` still shows content work "Running".

### Low

- **L1. Selling intent is split.** `/real-estate` is titled "Property Buying & Selling in Karachi" and `/list-your-property` "Sell or Rent Out Your Property". The mapping says `/real-estate` must not target owner submissions. Watch in Search Console.
- **L2. Early form submit loses input silently.** With `method="post"` and no `action`, a submit before hydration POSTs to the page. `/contact`, `/list-your-property`, `/services/renovation`, `/book-consultation` and `/admin/login` returned 200 locally and nothing is saved or reported. It does keep values out of the URL. Behaviour on Vercel not verified.
- **L3. Asset size in `seo-audit.md` finding 16 is wrong.** It says about 48 MB; the listed film files total 58.7 MB (61.8 MB with `models` and `env`). The polish report's "about 57 MB" is closer.
- **L4. One competitor claim is overstated.** `competitor-analysis.md` says StructSure states "PEC-registered engineers". On a fetch of https://structsure.com.pk/ (2026-12-25) a PEC badge and "Registered Civil Engineer" appear, but the explicit registration claim is Australian.
- **L5. Lengths above the plan's own guidance.** Titles: `/real-estate` 62 and renovation 61 characters. `/list-your-property` description: 167 characters.
- **L6. Office `LocalBusiness` markup rests on an unconfirmed point.** `owner-action-checklist.md` still asks whether both offices are staffed, signed and open to visitors. The markup and the contact page already present them as visitable.

## Checked with no defect found

- **Stuffing:** none. "Karachi" appears 11 times in about 845 words on the home page, mostly addresses, FAQ and footer.
- **Duplicates:** titles and descriptions are unique on the 12 sitemap pages. The pricing FAQ is deliberately reused on home.
- **Canonicals:** absolute on www for every page sampled. Unknown-slug 404 has `noindex` and no canonical.
- **Sitemap and robots:** 12 URLs; no sample, admin or API routes. `/admin/login` is `noindex, nofollow`.
- **Structured data:** parses; no telephone, ratings, price or hours; addresses match `contact.ts`.
- **Proxy:** `/services/x`, `/projects/x`, `/properties/x`, wrong case, `__proto__`, `toString` and nested paths return 404 on first request; all five sample project and listing slugs and service slugs prerender; trailing slash 308s. Database listings have no detail route (they link to `/contact#inquiry`), and projects are not database-backed, so neither can be wrongly 404ed. A future database detail route under these prefixes would be.
- **Legacy redirects:** `/services` 307; `relocation`, `maintenance`, `real-estate` and `move-in-package` 308 to the stated targets.
- **Cache headers:** film `v2` served `immutable`; git shows no in-place modification of `v2` or `v3` files. A missing file under `/film` or `/images` returned `no-store`, not the long header. Vercel not verified.
- **Phone:** no `tel:` link or `telephone` found; the WhatsApp number is gone from `contact.ts`.
- **Cleanup deletions:** build and typecheck pass. CSS rules under `.about-page` and `.page-hero-aside` were removed; their target classes (`.service-cards`, `.benefit-row`, `.photo-figure`) are no longer used in any component.
- **Keyword CSV:** 425 rows, 19 columns each, 29 clusters, no duplicate keywords, one target per cluster. `monthly_volume` and `difficulty` are `unverified` on every row. 249 competitor-derived, 176 inferred. 30 P1.
- **Source spot check (2026-12-25):** karvaan92 inspection price and home-care phrase, StructSure prices, eliteconstruction renovation topics, the apnadha checklist and superpowerfacility services exist as described.

## Commands run

| Check                                    | Result                        |
| ---------------------------------------- | ----------------------------- |
| `eslint .`                               | pass                          |
| `next typegen && tsc --noEmit`           | pass                          |
| `next build` (dummy `DATABASE_URL`)      | pass                          |
| `prettier --check src scripts`           | pass                          |
| `validate-seo.mjs http://localhost:4417` | pass, 12 pages, 12 in sitemap |

The server on port 4417 was started and stopped by this review. Ports 3000 and 8081 were not touched.

## Not verified

- No browser was run: layout, JavaScript-off rendering, client navigation and visual effect of the cleanup rest on the authors' reports.
- No database: `/properties` logs a query error locally; owner listings were not exercised.
- Rich Results Test, PageSpeed, social previews and Vercel headers.
- `.claude/agents` and `.claude/skills` files were not reviewed. Only some competitor claims were checked.

## Resolution (2026-12-25, after this review)

- M1: BreadcrumbList removed. M2: `/properties` now follows real listings, including approved database ones. M4: the validator catches all four defects. M5 and L3, L4: documents corrected. L5: two titles and one description shortened.
- M3 (past-work claim) and L6 (office visitability) are owner decisions in `owner-action-checklist.md`. L1 and L2 are unchanged and noted in `implementation-report.md`.
