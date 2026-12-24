# Production polish audit

Date: 2026-12-25. Scope: whole repository and public routes. Nothing was committed, pushed or deployed.

## Deployment readiness

**The changes in this audit are ready for your review.** Build, type check and lint pass. The **live site** still has three content issues that need your decision (H1–H3 below); they were not introduced here.

Not verified: anything that needs a database or Blob storage (no `.env.local` on this machine), real devices and touch, keyboard walkthrough, Lighthouse.

## Findings by severity

| #   | Severity | Finding                                                                     | Risk to fix     | Status         |
| --- | -------- | --------------------------------------------------------------------------- | --------------- | -------------- |
| H1  | High     | `/properties` shows sample listings on the live site                        | Removes content | Needs approval |
| H2  | High     | Footer says no imagery shows completed client work; "Our work" says it does | Needs facts     | Needs approval |
| H3  | High     | Public forms, admin login and photo upload have no rate limit               | Behaviour       | Needs approval |
| M1  | Medium   | Visitor label said "AI-generated"                                           | Safe            | Fixed          |
| M2  | Medium   | Template SVGs from the Next.js starter were publicly served                 | Safe            | Fixed          |
| M3  | Medium   | 13 unreachable source files and about 2,100 net lines of unused CSS         | Safe            | Fixed          |
| M4  | Medium   | README described a site with no database, no portal and a Three.js hero     | Safe            | Fixed          |
| M5  | Medium   | About 57 MB of superseded film files are deployed                           | Public URLs     | Needs approval |
| M6  | Medium   | No sitemap, robots, `metadataBase` or social image                          | Addition        | SEO workstream |
| L1  | Low      | Generic or clumsy wording, two spellings of inquiry, two of the brand name  | Safe            | Fixed          |
| L2  | Low      | Real Estate entry, pricing FAQ and owner banner were duplicated             | Safe            | Fixed          |

## AI artifacts identified and removed

- Inspection page caption: "AI-generated concept illustration." is now "Concept illustration." The sentence saying the defects are drawn and this is not a real project is unchanged.
- Starter-template assets `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` deleted. They were unreferenced; the URLs now return 404.
- A commented-out duplicate header in the 404 page removed.
- No lorem ipsum, dummy business details, AI-tool branding or generator tags were found in page text or metadata. The favicon and app icons are Rebuild's own.

Kept on purpose: code comments in `film-stills.ts`, `film-sequence.ts` and `xray-content.ts` that record which imagery is AI-generated (provenance, not visible to visitors); Unsplash photo credits and licence links; `design/asset-manifest.md`.

## Before and after

| Where                      | Before                                                                     | After                                                                         |
| -------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Services menu              | One partner across the whole property journey.                             | One team for inspection, building, upkeep and sales.                          |
| Renovation page heading    | Our work, not just our words.                                              | From our project photos.                                                      |
| Property management intro  | ...with updates you can rely on.                                           | ...with photographs and notes after visits.                                   |
| Booking page               | We confirm every request personally — there is no online calendar booking. | We reply to agree a time with you; nothing is booked automatically.           |
| List your property, step 4 | Enquiries come to our team first, so your details stay with us.            | Inquiries come to our team first, and your contact details are not published. |
| About description          | ...is a property and lifestyle partner in Bahria Town Karachi...           | ..., a subsidiary of NK Enterprises, handles inspection, renovation...        |
| Home description           | ...one partner for the whole property journey.                             | ...coordinated through one point of contact.                                  |
| Projects description       | Inspection, renovation, construction... projects by Rebuild                | Photographs of living rooms, kitchens... Rebuild has worked on.               |
| Logo alt text              | Rebuild Design and Realty                                                  | Rebuild Design & Realty                                                       |

The contact page note also lost "There is no online calendar booking", and the property page eyebrow changed from "Enquire" to "Inquire". The list-your-property description was rewritten for grammar.

## Code quality improvements

- `realEstate` is defined once in `services.ts` and used by the header, home cards, about, contact and booking pages.
- The home FAQ reuses the service pricing answer.
- The "Selling or renting out?" banner is one component, `components/shared/list-property-cta.tsx`.
- Stale selectors removed from `scroll-reveal.tsx`.
- `.env.example` now documents `BLOB_READ_WRITE_TOKEN`.
- `drizzle/meta` (generated) is excluded from Prettier.
- README rewritten to match the current application.

Debug logging: no `console.log` in application code. The existing warnings and errors report real failures and were kept.

## Unused code removed

- Components: `breadcrumbs`, `photo-figure`, `service-rows` (and CSS), `home-motion`, `service-marquee`, `room-illustration`, `service-grid`, `service-stack`, `problem-solver` (and CSS; its one type moved to `solver-items.ts`), `moving-estimate`, `relocation-story`.
- Exports: `whatsapp`, `inquiryUrl`, `whatsappMessageUrl` (this also removes the old WhatsApp number from source), `serviceStills`, an unused footer import.
- CSS: rules whose class names appear nowhere in the TypeScript source, and two unused keyframes. `globals.css` went from 5,892 to 3,817 lines.

All are recoverable from git. `design/status.md` had left `moving-estimate` and `relocation-story` to you; they were removed under this cleanup request.

## Files modified

See `git status` for the full list: 48 tracked files changed or deleted, one new component, plus this report and a `design/status.md` entry.

- Content: about, book-consultation, contact, home, list-your-property, projects, properties, property detail, real-estate, admin login and 404 pages; `site-header`, `site-nav`, `xray-stage`, `service-work`, `services.ts`.
- Code: `site-footer`, `scroll-reveal`, `home-faq`, `service-showcase`, `solver-items`, `renovation-scene`, `contact.ts`, `film-stills.ts`.
- Styles: `globals.css`, `film-headline.css`, `work-gallery.css`.
- Config and docs: `.env.example`, `.prettierignore`, `README.md`.

**Not part of this audit:** untracked `.claude/agents/seo-*`, several `.claude/skills/*` folders and `docs/seo/` appeared during the run from other work. They were not touched.

## Changes requiring approval

1. **H1, sample listings.** `/properties` lists five entries badged "Sample listing". The detail pages are `noindex`, but visitors see them. Five "Sample project" pages also still exist at `/projects/sample-*`, no longer linked from `/projects`. Recommendation: remove both sets; the listing page already has an empty state, and approved owner listings still appear.
2. **H2, footer disclaimer.** It reads "Photography and 3D visuals on this site are illustrative and are not property listings or completed client projects." `work-photos.ts` records the 38 "Our work" photographs as Rebuild's own. If they are, the footer should say that stock photos and 3D visuals are illustrative and project photos are Rebuild's work. Please also confirm client permission for publishing them (noted as unconfirmed in `design/status.md`, Run 62).
3. **H3, abuse protection.** `/api/listings/upload` issues upload tokens to anyone (images up to 5 MB each, unlimited requests). Inquiry and listing forms rely on a honeypot; admin login has only a 600 ms delay. Options: Vercel Firewall rate limits (no code) or an application limiter.
4. **M5, superseded film files.** Unreferenced: `public/film/{d,m,p,pl}`, `public/film/v2/m`, `start.webp`, `poster.webp`, `villa-desktop.mp4` (about 57 MB). The player uses `v2/{p,d,pl}`, `v2/start.webp` and `v3/m`.
5. **Other unreferenced assets.** `public/models/villa.glb`, `public/env/sky_1k.hdr`, `public/brand/rebuild-logo-v2.png`, `images/villa-dusk.jpg`, `images/moving-couple.jpg`, `images/moving-boxes.jpg`, `images/stock/facility-office-electrician.jpg`. The last four are still in the `photos.ts` credit register.
6. **Dependencies.** `three` and `@types/three` are not imported anywhere. Both `package-lock.json` and `pnpm-lock.yaml` are tracked although the project pins pnpm; delete the npm lockfile.

## Remaining issues

- No `error.tsx`: if the database is unreachable, `/properties` has no friendly fallback.
- Unknown service, project and property URLs render "not found" with HTTP 200 (`noindex`), because the response has already started streaming.
- Home service arrows scroll by card width plus 16 px, but the cards are 3 px apart.
- GSAP logs "target not found" on real estate, inspection and property management pages. This happens before and after the change.
- No automated tests.
- The homepage film is AI-generated concept footage; its only visible disclosure is the footer's "3D visuals... are illustrative". Keep that sentence if you edit the footer for H2.
- Brand lines such as "Beyond property. Built around your life." and "Every possibility." are generic but look deliberate, so they were left.
- `design/README.md` contains a local path from another machine.

## Validation results

`pnpm` is not on this machine's PATH, so the same tools were run from `node_modules/.bin`. The build used a dummy `DATABASE_URL`.

| Check                          | Baseline                                 | Final                                                                      |
| ------------------------------ | ---------------------------------------- | -------------------------------------------------------------------------- |
| `eslint`                       | Pass, 1 warning                          | Pass, 0 warnings                                                           |
| `next typegen && tsc --noEmit` | Pass                                     | Pass                                                                       |
| `next build`                   | Pass                                     | Pass                                                                       |
| `prettier --check .`           | Fail: `design/status.md`, `drizzle/meta` | Source passes. Remaining warnings are only in `docs/seo/` (not this audit) |
| Automated tests                | None configured                          | None configured                                                            |

Against a local production server:

- **Appearance:** computed styles of every element were compared before and after on 17 routes at 1440 and 390 px (headless Chrome, reduced motion). Differences appear only where wording changed (contact, list-your-property, renovation, property detail). The CSS removal changed no computed style in these states.
- **Text:** rendered text differs only by the wording changes listed above.
- **Behaviour:** mobile menu and project lightbox open; empty inquiry form shows three field errors; inquiry, listing and login APIs return 422 for empty input, 415 for non-JSON, 403 cross-origin; lead export returns 401 signed out; redirects unchanged. No database or storage writes were made.
- **Motion:** with motion on, a scripted fast scroll occasionally left a below-fold block not yet revealed. The unchanged build did the same, and repeat runs were clean.
- `/properties` shows a server error locally in both builds because there is no database.

## Potential regression risks

- A CSS rule for a class that is only generated at runtime would have been removed. No such class construction was found, but hover, focus and open states were only spot-checked.
- Scroll animations were not compared frame by frame.
- Deleted starter SVGs now return 404 if anything external linked to them.

Please check by hand before deploying: home film and service row, services mega menu, one scroll scene each on renovation, construction and facility pages, the inspection lens, and both forms on a preview deployment with a database.

## Update 2026-12-25: sample listings and projects removed (owner approved)

- Removed the 5 sample listings, 5 sample projects, both `[slug]` detail routes, their data modules and unused styles. Old sample URLs now return 404.
- `/properties` shows approved owner listings or the empty state. Its filters now use the owner-listing options (sale/rent; plot, villa, apartment, commercial).
- Verified locally: lint, typecheck, build, Prettier on src and scripts, `validate:seo`. Not verified: `/properties` with a real database, and no browser check.
- Earlier mentions of sample entries in these documents describe the state before this change.
