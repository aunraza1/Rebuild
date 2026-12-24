# 90-day roadmap

2026-12-28 to 2027-03-27. Scores are judgement (inferred), not measurements.

Score = business value x feasibility / effort, each rated 1-3. Higher goes first. Dependencies can override the score.

## Ranked backlog

| Rank | Work                                                           | Value | Feasibility | Effort | Score | Owner gate                        |
| ---- | -------------------------------------------------------------- | ----- | ----------- | ------ | ----- | --------------------------------- |
| 1    | robots, sitemap, `metadataBase`                                | 3     | 3           | 1      | 9.0   | Deploy                            |
| 2    | Titles and descriptions naming service, Karachi, both offices  | 3     | 3           | 1      | 9.0   | Deploy                            |
| 3    | Search Console and Bing verification, sitemap submit           | 3     | 3           | 1      | 9.0   | Accounts                          |
| 4    | Service pages visible without JavaScript                       | 3     | 3           | 1      | 9.0   | Deploy                            |
| 5    | Visible copy that says Bahria Town only                        | 3     | 3           | 1      | 9.0   | Deploy                            |
| 6    | Real 404 for unknown slugs                                     | 2     | 3           | 1      | 6.0   | Deploy                            |
| 7    | Structured data with both office addresses                     | 2     | 3           | 1      | 6.0   | Name decision                     |
| 8    | Google Business Profile per eligible office                    | 3     | 3           | 2      | 4.5   | Name, signage, video verification |
| 9    | Lead events and analytics                                      | 3     | 3           | 2      | 4.5   | IDs, privacy decision             |
| 10   | Inspection page depth (I1, I3, P1, P3)                         | 3     | 3           | 2      | 4.5   | Inspector input                   |
| 11   | Property management depth, overseas section                    | 3     | 3           | 2      | 4.5   | Reporting practice                |
| 12   | Renovation and construction page depth                         | 3     | 2           | 2      | 3.0   | Project photos                    |
| 13   | Home film transfer weight and asset caching                    | 2     | 2           | 2      | 2.0   | Motion coordination               |
| 14   | Inspection checklist guide                                     | 2     | 2           | 2      | 2.0   | New route, inspector input        |
| 15   | Social image, portfolio alt text, heading levels, layout shift | 1     | 3           | 1      | 3.0   | Image choice                      |
| 16   | Citations, social profiles, parent-company link                | 2     | 2           | 2      | 2.0   | Accounts                          |
| 17   | Facility management proof                                      | 3     | 1           | 2      | 1.5   | Client permission                 |
| 18   | Cost-factor guides                                             | 2     | 2           | 3      | 1.3   | Pricing expertise                 |

## Phases

| Days                    | Goal               | Work                                                                                                                   | Exit check                                                                                                                             |
| ----------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1-14 (28 Dec - 10 Jan)  | Foundations        | Ranks 1-6, 7 (if name decided), form `method` fix (done locally with ranks 1, 2, 4-7); owner answers the decision list | Build passes; after deploy: robots and sitemap 200, absolute canonicals, 404 on first request, service text visible without JavaScript |
| 15-30 (11 - 26 Jan)     | Measure and locate | Ranks 3, 8, 9, 15                                                                                                      | Sitemap accepted; lead events seen in debug view; profiles submitted                                                                   |
| 31-60 (27 Jan - 25 Feb) | Service depth      | Ranks 10, 11, 12, 13; publish checklist guide if approved                                                              | Each page has one primary intent and real supplied detail; independent review done                                                     |
| 61-90 (26 Feb - 27 Mar) | Proof and review   | Ranks 14, 16, 17, 18; pre-monsoon inspection section live                                                              | Day-90 review of Search Console queries and leads; decide on overseas page and second guide                                            |

Ramadan and Eid fall roughly in February-March 2027 (confirm dates); collect owner material before then.

## File ownership

Orchestration and owner approvals stay with the lead in the main conversation. Start only after production-polisher finishes and hands back. One editor per file.

| Role                   | Files                                                                                                                                                                                                                                                                   | Task                                                  |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| seo-technical-engineer | `src/config/site.ts` (new), `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/proxy.ts`, `src/app/(site)/services/[slug]/page.tsx`, `projects/[slug]/page.tsx`, `properties/[slug]/page.tsx`, `src/components/shared/json-ld.tsx`, `next.config.ts` | Discovery, status codes, rendering, schema, headers   |
| seo-content-specialist | `src/features/services/services.ts`, metadata and copy in `(site)/page.tsx`, `about`, `contact`, `real-estate`, `list-your-property`, `book-consultation`, `properties` pages; `home-why.tsx`, `home-faq.tsx`, `site-footer.tsx`                                        | Titles, descriptions, location wording, service depth |
| frontend-engineer      | `work-reel.tsx`, `journey-rail.tsx`, `inquiry-form.tsx`, `listing-form.tsx`, `use-json-form.ts`, `src/lib/analytics.ts` (new), `src/components/shared/analytics.tsx` (new), `(site)/layout.tsx`, `.env.example`                                                         | Alt text, headings, form method, events               |
| motion-engineer        | `film-hero.tsx`, `film-frames.ts`, inspection components                                                                                                                                                                                                                | Film weight, layout shift                             |
| seo-local-specialist   | `docs/seo/local-seo-checklist.md`                                                                                                                                                                                                                                       | Profile and citation preparation; no account actions  |
| seo-quality-auditor    | read only                                                                                                                                                                                                                                                               | Review before any deploy                              |
| Owner                  | external accounts, `src/config/contact.ts` facts                                                                                                                                                                                                                        | Decisions and account actions                         |

Shared-file handoffs: content supplies strings for `layout.tsx` to the technical engineer; `src/config/contact.ts` is edited only by the technical engineer and only with owner-approved values.

## Day-90 review measures

Indexed pages, queries and pages with impressions, lead events by page, profile website clicks, overseas inquiries from the admin lead list, lab performance against the 2026-12-25 baseline. No targets are set: there is no baseline data.
