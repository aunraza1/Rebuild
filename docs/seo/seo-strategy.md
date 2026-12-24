# SEO strategy

Consolidated 2026-12-25 for https://www.rebuildgroup.net. Companion files: `keyword-to-page-mapping.md`, `90-day-roadmap.md`, `content-calendar.md`, `analytics-setup.md`.

## Position

One Karachi team that can inspect a property, repair or build it, and then look after it, with offices in Bahria Town and DHA Phase VI (repo: `src/config/contact.ts`). Rebuild is a subsidiary of NK Enterprises.

- Name both offices. Do not position the business as Bahria Town only.
- Do not claim coverage beyond what is verified. Office locations are facts; "we serve all of Karachi" needs owner confirmation.
- No phone numbers, invented prices, reviews, credentials or client work.

## Baseline before implementation (observed 2026-12-25)

Source: `seo-audit.md`, `technical-seo-report.md` (live site, server HTML, headers, headless Chrome lab runs). The working tree held undeployed changes, so re-crawl after deploy.

| Area                         | Observation                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Discovery                    | `/robots.txt` and `/sitemap.xml` 404; canonicals relative                                                     |
| Status codes                 | Unknown service, project and property slugs return 200 before turning 404                                     |
| Rendering                    | Service pages blank without JavaScript                                                                        |
| Performance (lab, not field) | Home transfers about 20 MB on desktop within 8 s; mobile LCP 3.5 s                                            |
| Metadata                     | Titles omit Karachi; several descriptions name Bahria Town only                                               |
| Entity data                  | One bare `Organization`; no addresses; no social image                                                        |
| Visibility                   | Not found by a US-only web search tool, including brand queries. This does not prove it is absent from Google |

No Search Console, analytics, volume, difficulty, ranking or traffic data exists. This table describes production before any change. Changes are now implemented in the working tree but not deployed (`implementation-report.md`), so there is no production before/after comparison.

## Sources

| Input                                                           | Evidence type                        | Limit                                      |
| --------------------------------------------------------------- | ------------------------------------ | ------------------------------------------ |
| Repository (services, offices, navigation)                      | verified fact                        | Undeployed edits present                   |
| Live site crawl and lab tests, 2026-12-25                       | observed                             | Not field data                             |
| Competitor pages (URLs in `competitor-analysis.md`), 2026-12-25 | competitor-derived                   | Claims unverified                          |
| Web search results (`serp-analysis.md`), 2026-12-25             | observed, US-only tool               | Not Pakistani Google results               |
| 425 keyword candidates (`keyword-intelligence.csv`)             | 249 competitor-derived, 176 inferred | No observed search behaviour was collected |

## Competitors (competitor-derived, 2026-12-25)

| Field         | Who                                                                                                                             | What it means                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Inspection    | [StructSure](https://structsure.com.pk), [Karvaan92](https://karvaan92.com/inspection)                                          | Closest specialists; few others seen. Best early opening (inferred) |
| Overseas care | [Wahan](https://wahan.app/karachi/), [Karvaan92 home care](https://karvaan92.com/home-care), [RentEdge](https://rentedgepk.com) | Win on visit evidence and process detail                            |
| Renovation    | [Home Experts](https://www.homeexperts.pk), [Karachi Repairs](https://karachirepairs.com), DHA studios                          | Crowded; win on real project evidence                               |
| Construction  | [Naffees & Sons](https://nfsons.com), [Elite](https://eliteconstruction.com.pk)                                                 | Cost guides carry this topic                                        |
| Facility      | [Super Power](https://superpowerfacility.com), [Feroza](https://ferozaenterprises.com.pk)                                       | Established B2B firms showing clients and certifications            |
| Real estate   | Zameen and Graana profiles                                                                                                      | Treat portals as channels                                           |

Do not copy their thin area-page grids, self-marked-up ratings or keyword-stuffed titles.

## Strategy pillars

1. **Be crawlable and correct**: robots, sitemap, absolute canonicals, real 404s, server-visible service content.
2. **Say what and where**: service and Karachi in titles and descriptions; both offices named.
3. **Five service pages carry the demand**: one primary intent each, deepened with real detail. No new commercial pages in 90 days.
4. **Proof over volume**: sample report, inspection method, real photographs with consent, honest cost factors.
5. **Local entity**: matching name and address on Google Business Profile for each eligible office, then citations and genuine reviews (`local-seo-checklist.md`).
6. **Measure before expanding**: Search Console and lead events first; expand on observed queries.

## Order of attack

1. Inspection and property management (distinctive offer, fewer dedicated competitors seen; inferred).
2. Renovation and construction (highest business value, crowded).
3. Facility management (B2B; needs references).
4. Real estate and listings (portal-dominated; depends on real listings).

## Priority keywords

The 30 priority phrases are in `keyword-opportunities.md`, with targets as amended in `keyword-to-page-mapping.md`. By page:

| Page                | Priority phrases (rank)                                                                                                                                                                                                                                                    |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inspection          | property inspection Bahria Town Karachi (1), pre-purchase inspection Karachi (2), home inspection DHA Karachi (3), property valuation Bahria Town Karachi (23), wall seepage problem Karachi (24), deewar mein seelan ka ilaj (29)                                         |
| Property management | property management for overseas Pakistanis (4), manage my property in Karachi from abroad (5), property management Bahria Town Karachi (6), home care for overseas Pakistanis (7), property caretaker service Karachi (8), managing property in Pakistan from abroad (26) |
| Renovation          | renovation Bahria Town Karachi (9), villa renovation (10), renovation contractor (11), home renovation DHA Karachi (12), home renovation services Karachi (13), office renovation Karachi (20), kitchen renovation (21), interior design Bahria Town Karachi (22)          |
| Facility            | facility management company Karachi (14), janitorial services Karachi (15), manpower supply company Karachi (16)                                                                                                                                                           |
| Construction        | grey structure contractor (17), house construction Bahria Town Karachi (18), construction company in Bahria Town Karachi (19), build house in Karachi from abroad (27)                                                                                                     |
| Guides              | what to check before buying a house in DHA Karachi (25), house renovation cost Karachi (28)                                                                                                                                                                                |
| List your property  | rent out my house Bahria Town Karachi (30)                                                                                                                                                                                                                                 |

## Validation status

| Check                                              | State                                        |
| -------------------------------------------------- | -------------------------------------------- |
| CSV: 425 rows, 29 clusters, one target per cluster | Run 2026-12-25                               |
| Lint, typecheck, build, Prettier, validator        | Pass locally (`implementation-report.md`)    |
| Independent quality review                         | Done; findings handled (`quality-review.md`) |
| Rich Results Test, PageSpeed Insights, field data  | Not obtained                                 |

## Blockers

- Owner: business name, service confirmations, coverage, proof material, account access (`owner-action-checklist.md`).
- `/projects` calls its photographs work "we have worked on" (`work-photos.ts` says supplied by Rebuild), while the footer says photography and 3D visuals on the site are illustrative and not completed client projects. The owner must confirm which photographs are real work. Both claims are deliberately unchanged.
- No Search Console, analytics or field data exists.

## Deployment readiness

Code is implemented and passes local checks, but is not deployed. Before deploying: the owner resolves the past-work claim above and approves; someone checks the listed pages in a browser and with a real database. See `implementation-report.md`.
