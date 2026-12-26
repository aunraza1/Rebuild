# Orchestration status

## Current scope (2026-12-11, run 2)

Brand-aligned multi-page redesign from the user's specification and supplied logo. Logo colors are the theme (navy #273B6D, orange #FF7500). Content was sourced from general industry practice because no Rebuild business specification was found online or in the repo. Nothing here claims credentials, statistics, testimonials, listings or completed projects.

## Gates

| Gate        | State            | Evidence / note                                                                                                                   |
| ----------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 0 Audit     | Passed           | 3D was rendering in headless Chrome. The likely cause on the user's machine is OS Reduce Motion or disabled WebGL. Unconfirmed.   |
| 1 Direction | Passed           | Logo-derived tokens in `src/app/globals.css`. Fonts: Outfit (headings), Quicksand (labels), Geist (body).                         |
| 2 Contracts | Passed (interim) | 8-scene state documented in `home-scene.ts` header and motion-storyboard.md.                                                      |
| 3 Hero      | Blocked (assets) | The 8-scene story works on the procedural placeholder villa. A photoreal villa needs a licensed GLB, which has not been supplied. |
| 4 Rollout   | Passed (lab)     | All 15 requested routes plus redirects from the old routes. Evidence in design/evidence/v2.                                       |
| 5 Review    | Partial          | 1920/1440/1280/768/390/360 captured. Real devices, keyboard walkthrough, Lighthouse and live reduced-motion toggle not run.       |
| 6 Delivery  | Done             | Uncommitted working tree.                                                                                                         |

## Decisions

- Forms validate input and open a prefilled WhatsApp message. There is no backend and nothing is stored.
- No new dependencies. R3F, Drei and Lenis were not added; vanilla Three.js and GSAP plus native scroll are used.
- Old routes return 308 to the new ones (next.config.ts).
- `/properties` and `/projects` hold typed, empty data modules and show honest empty states. Unknown slugs render not-found with `noindex`, but HTTP status is 200 because the response streams (Cache Components behavior).
- Navigation sits in Suspense with a static fallback bar, which is required for dynamic routes under Cache Components.

## Next actions (need the owner)

1. Licensed villa GLB. Drop it at `public/models/villa.glb` (path in `src/features/home/scene-config.ts`) and it loads automatically, replacing the procedural shell. Inspection and maintenance marker positions will need tuning per model. Free, real Bahria-specific models were not found online (searched 2026-12-11). Candidates: CGTrader "Realistic Pakistani residential architecture" (paid), Sketchfab CC-BY villas (login required).
2. Official business specification, to replace the industry-standard copy in `src/features/services/services.ts`.
3. Verified listings and approved projects with photos.
4. Production domain for `metadataBase`, sitemap and robots.
5. Logo as SVG.

## Run 3 — photo-cinematic direction (2026-12-11)

User feedback: the procedural 3D villa and SVG room "don't feel real"; the reference was a photoreal villa render.
Decision: replace the WebGL villa with a photo-cinematic scroll story (framed full-height photo per chapter, crossfade + slow zoom, GSAP word reveals kept). The relocation signature now steps through real photographs. Service heroes, About and Real Estate heroes carry photographs via `PhotoFigure`.

- Removed: `home-scene.ts`, `scene-config.ts`, `room-scene.ts`, Poly Haven test assets (`public/models`, `public/textures`, `public/env`). The `three` dependency is now unused; removal left to the owner.
- Photos: `src/config/photos.ts`, files in `public/images`, Unsplash License, credited in captions, labelled illustrative (several look like AI renders, not Rebuild work). Credits: Arthur Baudry, Naksha Banwao, Zoshua Colah, Vitaly Gariev, Dina Badamshina, Puscas Adryan, Joel Muniz, bhagya laxmi, Caroline Badran.
- Verified: prettier, lint, typecheck, build pass; headless Chrome at 1440 and 390/360 — no overflow, 1 h1.
- Next: replace stock photos with Rebuild's own project/site photography when available (same `photos.ts` entries).

## Run 4 — 3D restored with a real house model (2026-12-11)

User rejected the photo-only home ("site bekar lag rahi hai") and asked to keep the 3D pattern with any real bungalow model.

- `public/models/villa.glb`: "Modern Two-Story House", mint.gg free 3D models, CC0 1.0 (https://mint.gg/free-3d-models/modern-two-story-house). 1 mesh, textured, 1.5 MB. Its back face is plain, so camera keys stay on the front hemisphere.
- `public/env/sky_1k.hdr`: Poly Haven kloofendal_38d_partly_cloudy, CC0 (image-based lighting).
- `home-scene.ts` rewritten around the GLB: HDRI env, soft sun shadows, lawn plinth, inspection/maintenance markers anchored to the model bounds, overseas rings, golden-hour shift; villa-dusk photo is the fallback poster.
- Relocation signature, service/about/real-estate heroes keep their photographs.
- Verified: prettier, lint, typecheck, build; headless Chrome 1440/390 no overflow.
- Next: a higher-detail licensed GLB (CGTrader ~$30–45) can replace villa.glb with no code change.

## Run 5 — AI scroll film replaces the WebGL villa (2026-12-11)

- Source clips: Google Flow (Veo), generated by the owner from prompts in this session; kept outside the repo in `../Rebuild-assets/`. Illustrative only — labelled as an AI-generated architectural study.
- Film: 6 chapters, 0.4s crossfades, 20.4s → 245 WebP frames at 12fps, 1280px, 15 MB in `public/film/` (`start.webp` is the poster). Chapter fractions are documented in `film-sequence.ts`. Assembly is the disassembly clip reversed; facade glide trimmed to 2.4s (hard cut at 2.5s). Unused alternate: `House_lights_turn_on_at_bfb6a0e4.mp4`.
- Code: `src/features/home/components/film-sequence.ts` (progressive frame loader + cover-fit canvas scrubber) replaces `home-scene.ts`; `scroll-home.tsx` keeps its GSAP chapters, reduced-motion path and poster fallback.
- Now unused: `three`/`@types/three` dependencies, `public/models/villa.glb`, `public/env/sky_1k.hdr` — removal left to the owner.
- Verified: prettier, lint, typecheck, build; headless Chrome 1440×900 and 390×844 at 7 scroll points — film ready, no overflow, one h1, no console errors.
- Retake candidates: a 1080p re-export from Flow (clips are 720p), and a longer facade glide without a cut.

## Run 6 — premium pass + official services (2026-12-11)

- Home film: full-bleed dark cinema stage below the nav, navy scrim, restrained type, chapter scale and frame removed. Frames rebuilt at 1920px (lanczos + light sharpen, q78, 32 MB). Crop anchored near the top (rooflines kept). Player eases toward scroll and blends adjacent frames; frames pre-decoded.
- Services now follow the owner's official list: renovation, property-inspection, construction (new), property-management (merges overseas + maintenance), facility-management (new, with industries), plus /real-estate (buying, selling, investment consultancy). Relocation removed; old routes 308 to /services/property-management.
- Unused now: signatures/relocation-story.tsx, signatures/moving-estimate.tsx and their CSS — removal left to the owner.
- Verified: lint, typecheck, build; all 33 official items render; routes 200, redirects 308; headless Chrome 1440 and 390, no overflow or console errors.

## Run 7 — site-wide premium pass (2026-12-11)

- Film stills (`public/images/film/*.webp`, config `src/config/film-stills.ts`) used as cinematic backdrops: every PageHero (`image` prop) and every service hero, labelled "Illustrative concept imagery". Source film and frame-build script saved in `../Rebuild-assets/`.
- Service grid replaced by image cards (5 services + Real Estate). Full-bleed image break on service pages. Footer statement over the night aerial.
- Type refined site-wide (Outfit 300–700 now loaded; lighter headings, line eyebrows, square uppercase buttons).
- `ScrollReveal` client component (in layout, under Suspense): fade-up on scroll; content stays visible without JS and for reduced motion.
- Verified: lint, typecheck, build; headless Chrome 1440 and 390 on services, a service page, about, contact, real estate — no overflow, no console errors.

## Run 8 — photographic redesign, film removed (2026-12-11)

- Home: pinned scroll film removed (scroll-home, film-sequence, split-words, public/film deleted). New `HomeHero` (real photo, headline, consultation + WhatsApp + call, trust cues taken from existing service commitments), `ServiceShowcase` (alternating rows, one photo per service), `HomeMotion` (GSAP ScrollTrigger parallax on photos only: transform, no pinning, reduced-motion off), industries, process, contact band.
- Photos: 8 Unsplash photos in `public/images/stock/`, registered with photographer and source page in `src/config/photos.ts` (`servicePhotos` map). Each photo page was checked for "Free to use under the Unsplash License" (not Unsplash+). Rejected Unsplash+ and 3D-render candidates. Hero: Michael Brown, Nikon D850, https://unsplash.com/photos/cUoXTLVFQ9M.
- Page and service heroes, service cards and footer now use these photos. Film stills remain only in sample project/listing galleries.
- Dead film-story CSS removed (103 rules); backup of the previous stylesheet was kept outside the repo during the change.
- Verified: lint, typecheck, build; Chrome audit of 13 pages — all visible images load, all have alt, one h1 each, no overflow, no console errors or failed requests, all 23 internal links return 200; home scroll: 0 frames over 50 ms.

## Run 9 — film restored, lighter and short; elegant serif type (2026-12-11)

- Owner wants the 3D film kept but smooth. `FilmHero` (client): sticky stage inside a 240svh section (200svh on mobile) over native scroll, with no GSAP pin. Hero copy and CTAs show from the first paint and fade by 14% progress. Three captions, a progress hairline, skip link. Reduced motion shows the poster at 100svh.
- Frames: 184 at 10fps, 1600px, q74, 18 MB. The assembly clip is reversed and played at 2× to remove the near-static stretch (it read as "scroll frozen"). The build script is saved as `../Rebuild-assets/build-frames.py`.
- Player (`film-sequence.ts`): decode-before-use, coarse-to-fine loading, eased playhead, adjacent-frame blending, DPR capped at 1.25.
- Type: Cormorant Garamond serif for headings with italic orange accents; sans kept for body, labels and buttons.
- Verified: lint, typecheck, build; 13-page audit (images, alt, h1, links 200, no errors); home scroll 0–1 frames over 50 ms in headless Chrome.

## Run 10 — one-take film

- Replaced the multi-clip film with a single continuous Flow shot (8s, 1280x720, 24fps): 192 WebP frames (17 MB); FILM_FRAME_COUNT=192.
- Retimed captions: assembly 0.16–0.38, facade 0.42–0.72, interior 0.78–1.
- lint, typecheck and build pass; a headless 1440px scroll shows every part and caption; no console errors and no overflow.

## Run 11 — mobile pass

- Phone hero slimmed (heading and actions only, scrim at the bottom); hero and caption type reduced.
- Fixed the mobile menu drawer, which was clipped to the header height by backdrop-filter.
- Form fields at 16px (no iOS focus zoom); 44px journey links; small print raised to 11px.
- Audit of 16 routes at 320/375/414/768: no horizontal overflow, no JS errors, images load at 750w on phones.

## Run 17 — logo, footer (2026-12-12)

- Note: the working tree was reset to HEAD outside this session; Runs 13–16 are no longer on disk (staged copies remain as dangling git blobs). Owner has not yet said whether to recover them.
- Logo: white background removed (colour-to-alpha) → `public/brand/rebuild-logo-dark.png`; white/orange variant `rebuild-logo-light.png` for the navy footer. Footer logo chip and the nav multiply blend removed.
- Footer identical on all routes (the home-only rule hiding the statement band is gone), consultation button removed, compact sizing block at the end of globals.css. Footer height at 1432×692 ≈ 500px.
- `film-sequence.ts` carries an unmeasured ImageBitmap loader (scroll-lag fix in progress).
- Run 18: home industries section redesigned (IndustriesSection: portrait photo + numbered list); styles at end of globals.css. Dev server CSS HMR missed the edit; verified on a production build.
- Run 19: home 'How it works' redesigned (ProcessSection: intro + contact links beside 2×2 numbered step cards, lining-figure numerals); styles at end of globals.css. Verified on production build at 1432×692 and 390.
- Run 20: new logo (owner-supplied, already transparent) → public/brand/rebuild-logo-v2.png (900×309); old logo files removed. Film blur fixed: bitmaps at full 1280 source width (phones: screen width), canvas density up to 2× (was 1024 / 1.25×). Verified at 2× DPR: canvas 2864×1232, ready. Source clip is 720p, so a 1080p re-export would be sharper still.
- Run 21: Property Inspection & Assessment is now service 01 everywhere (services.ts order + ids swapped with Renovation, 02); text lists in metadata, about, footer and hero reordered to lead with inspection. Verified in browser: mega menu, footer, home showcase, /services, contact select.
- Run 22: /services/property-inspection — SVG hotspot house replaced by `InspectionWalkthrough` (sticky photo stage, scroll-linked steps via IntersectionObserver, CSS scan line, viewfinder corners, pulsing pin, Ken Burns, progress; reduced-motion static). 5 new Unsplash-License site-inspection photos in `public/images/stock/insp-*.jpg` (licenses checked per page), hero now `insp-measuring-wall`. Verified 1432×692 and 390×844 in headless Chrome: no overflow, no errors from this change.
- Run 23: service pages — problem cards with photos (problemPhotos map, icon fallback), icon solution cards, scope dots inline, benefit cards with icons/lining numerals, process steps with icon nodes (class svc-process; home .process-steps untouched), tighter walkthrough spacing. Icons from service-icon.tsx keyword map. Checked 1432×692 and 390 on inspection + renovation.
- Run 24: hero secondary links removed (home film hero, service hero, project detail); .button--primary is brand orange everywhere; Why-Rebuild cards redesigned; problem/solution/benefit/process cards and walkthrough stage use --photo-shape and scroll-reveal. Rule added to CLAUDE.md.
- Run 25: WhatsApp links removed site-wide (footer, home process, contact card, service hero/inquiry, copy); walkthrough step spacing tightened. Forms still submit via WhatsApp on purpose: owner will supply a DB/inquiry portal later.
- Run 26: photo walkthrough + problem photos on all 5 services (data in src/features/services/walkthroughs.ts, component signatures/service-walkthrough.tsx). 28 new Unsplash-License photos public/images/stock/svc-*.jpg (license checked per page; 3 branded candidates rejected). Old SVG signatures (renovation-compare, overseas-report, maintenance-systems) deleted. Facility hero swapped off a branded shirt photo; home industries section still uses that photo.
- Run 27: orange CTAs white text; home industries 50/50 symmetric with stretched photo, branded photo replaced (fmCleaning).
- Run 28: About (story+photo, icon principles, audiences, service grid, photo CTA) and Contact (contact cards, navy panel + form) redesigned; ScrollReveal fade-ups now start after hydration (fixed dev hydration mismatch).
- Run 29: About team section (src/features/team/team.ts data + monogram placeholders) and split CTA panel replacing the full-bleed photo CTA.
- Run 30: phone number removed site-wide; offices (Bahria Town + DHA) with Google Maps links on contact page and footer; About team section + split CTA.

## Run 31 — Home corporate section system (stsginc.com as inspiration)

- Home after the film: TrustStrip (factual counts from config) → HomeServices (6-card grid: photo, number, "What we do", 3 scope bullets) → marquee → HomeWhy (numbered 01–04 on navy) → Industries → Process → ClosingStatement → CtaPanel.
- `// LABEL //` eyebrow (`.slash-eyebrow`). No invented stats, logos or testimonials.
- Services page from Run 30: stacking cards, journey cards, CtaPanel. Secondary text links removed site-wide.
- Checks: typecheck 0, lint 0 errors (1 pre-existing footer warning), 1432/390 screenshots, overflow 0.

## Run 32 — Home eye-catch pass

- HomeServices → expanding full-photo panels (CSS hover/focus, vertical titles, chips, orange Explore); stacked on mobile.
- ClosingStatement → full-bleed construction photo band with large white statement.
- Checks: typecheck 0, lint 0 errors, 1432/390 overflow 0.

## Run 33 — Reverted Runs 31–32 on home (owner preferred previous version)

- Home restored to the committed (HEAD) original: FilmHero, ServiceShowcase rows, HomeMotion, Process. Industries moved from Home to About ("Industries we have served", owner-confirmed). Services page keeps the stacking cards via new ServiceStack component.

## Run 34 — Leads database + admin portal

- Drizzle ORM + postgres.js + Zod. Tables: leads, admins, admin_sessions (migration drizzle/0000, applied).
- Public InquiryForm now saves to DB via server action (honeypot, server validation). No WhatsApp.
- Public pages moved into src/app/(site) route group (URLs unchanged); /admin has its own chrome, noindex.
- /admin/login, /admin/leads (status tabs, search, pagination), /admin/leads/[id] (status update), /admin/leads/export (CSV).
- Auth: scrypt passwords, random session token (SHA-256 stored), httpOnly cookie scoped to /admin, 12h.
- Admin accounts: ADMIN_PASSWORD=… pnpm admin:create <email> "<Name>".
- Blocker: the running dev server must be restarted after the route-group move before build/QA.

## Run 35 — Property listing submissions

- /list-your-property (public form) → property_listings (pending). Admin /admin/listings approve/reject.
- Approved listings show on /properties with type, purpose, size and RB reference only.
- Initial admin account created. Login placeholders added. E2E verified in headless Chrome; test rows deleted. Build passes.

## Run 36 — Admin shell

- Admin email corrected. Portal pages moved to src/app/admin/(portal) with sidebar (grouped nav from features/admin/shell/nav.ts) + sticky header (section title, account, sign out); off-canvas drawer under 960px.

## Run 37 — JSON APIs for all forms

- Replaced Server Actions with Route Handlers: POST /api/inquiries, /api/listings, /api/admin/login, /api/admin/logout; PATCH /api/admin/leads/[id], /api/admin/listings/[id]. Consistent JSON + HTTP status; same-origin + JSON content-type required; session cookie path now "/".
- Honeypot renamed (Chrome autofilled "company", silently dropping real submissions).

## Run 38 — Listing photos + admin review UX

- Private Vercel Blob store "rebuild-listings" (prod/preview/dev). Optional owner photos (max 6, 5MB, JPG/PNG/WebP) via client upload + /api/listings/upload token route; served to admins only via /api/admin/listing-photo.
- Migration 0002 adds property_listings.photos. Admin list: thumbnail, inline Approve/Reject, Review link. New listing detail screen (gallery, property/owner cards, timeline, public preview).

## Run 39 — First load and home hero (2026-12-18)

- Loading pill removed. The sharp still stays up until the first scroll, so preview frames no longer show at load.
- Hero: larger headline, one line of copy, one button; assurances list removed; header CTA hidden until scrolled on home; lighter desktop scrim.
- Verified: prettier, lint (1 existing footer warning), typecheck, build (dummy DATABASE_URL); headless Chrome 1440 and 500 wide, scroll check at 1440 (video shows, no errors, no overflow).
- Not run: scroll check on a portrait stage (frame player), real devices.

## Run 40 — Warm neutrals and two fonts (2026-12-18)

- Public palette warmed (paper, sand, taupe lines); navy and orange unchanged; orange text darkened to #ad4a08 for contrast. Admin keeps its cool surfaces.
- Fonts reduced to Cormorant Garamond and Geist. Public small print at least 12px, tracking capped at 0.16em.
- Verified: lint (1 existing footer warning), typecheck, build (dummy DATABASE_URL); headless Chrome 1440 and 390 on home, services, about, contact, admin login: no overflow. Admin screens behind login not checked.

## Run 41 — Home service tiles and steps (2026-12-18)

- Service rows replaced by 4:5 portrait tiles (3/2/1 columns); intro paragraphs and bullet lists dropped from home (still on service pages).
- "How it works" is now four open numbered columns without cards.
- Verified: lint (1 existing footer warning), typecheck, build (dummy DATABASE_URL); headless Chrome 1440 and 390, no overflow; phone hero poster checked with and without reduced motion. Real devices not checked.

## Run 42 — Bold home pass (2026-12-18)

- Owner: site still not eye-catching. Full-screen hero under a see-through header (white logo via CSS filter), larger headline; services are a dark mosaic gallery with titles on the photos.
- Verified: lint, typecheck, build; headless Chrome 1440/390 no overflow; all six tiles link correctly. Awaiting owner's verdict; real devices not checked.

## Run 43 — Light logo and inner pages (2026-12-18)

- New public/brand/rebuild-logo-light.svg (white wordmark, orange dots), used by the header over photo heroes.
- Photo heroes on inner pages run under a see-through header with larger headlines; cards on About, Contact and service pages lose borders and shadows.
- Verified: lint, typecheck, build; headless Chrome on home, about, contact, renovation, real estate, projects. /properties returns 500 locally: DATABASE_URL is not set (no .env.local).

## Run 44 — Edge-to-edge gallery trial (2026-12-18)

- Owner asked to see the home gallery full width with square corners. Overrides the soft-corner photo rule for this section only; awaiting verdict. CLAUDE.md rule unchanged.
- Verified: prettier check; headless Chrome 1440 and 390, no overflow. Lint/build not rerun (CSS only).

## Run 45 — Film load and scroll lag (2026-12-18)

- Desktop now uses the frame player: public/film/d (192 WebP, 1920x1080, 21 MB, progressive) with the pl preview. Video scrubbing code removed; public/film/villa-desktop.mp4 is unused and kept for now.
- Verified: lint, typecheck, build; headless Chrome 1440 and 390 scroll test: shown frame follows scroll, no errors, mp4 not requested. Smoothness on a real machine and slow network not measured.

## Run 46 — New hero film (2026-12-18)

- Source: owner Google Flow clip, ../Rebuild-Assets/Camera_entering_luxury_villa_6ff9b000_1080p.mp4 (1920x1080, 8s; Flow 1080p download). Frames in public/film/v2/.
- Old film files (public/film/d, pl, m, p, start.webp, mp4) are unused and kept for rollback.
- Verified: lint, typecheck, build; scroll test 1440 and 390, no errors. Real devices not checked.

## Run 47 — Card surfaces restored (2026-12-18)

- Owner: cards had lost background and shadow. White surface and soft shadow restored on process steps, problem, solution, benefit, audience, contact and team cards; still no borders.
- Verified: lint, typecheck, build; headless Chrome 1440 (home, about, contact, renovation) and 390 (home), no overflow.

## Run 48 — Phone collage and film sharpness (2026-12-18)

- Up to 800px the home gallery is a two-column collage (tiles 1 and 4 full width, pairs between). Film canvas density cap raised to 3x.
- Verified: lint, typecheck, build; headless Chrome 390 at 3x: tile links correct, no overflow. Real phone not checked. Sharper phone film needs a vertical 1080x1920 source.

## Run 49 — Property Inspection page: "Fresh paint" lens (2026-12-19)

- Owner: home approved, inner pages still flat. First inner page: /services/property-inspection (`InspectionPage`); other services unchanged.
- Hero is a draggable lens over a finished room that reveals drawn, illustrative defects (`components/inspection/`), with 5 numbered points, keyboard arrows and a "See behind it all" toggle. Then challenge rows, existing walkthrough, sample report tabs (no prices or values), process route, inquiry, related, FAQ.
- Shared page end extracted to `service-closing.tsx`.
- Verified: prettier, lint (1 existing footer warning), typecheck, build; browser at 1440 and 390, no overflow or console errors; renovation page still renders.
- Not checked: real touch drag, reduced motion, keyboard walkthrough. Awaiting owner's verdict before extending to other pages.

## Run 50 — Banner back, lens as its own section (2026-12-19)

- Owner feedback: keep the same photo banner as other pages (`service-hero.tsx`, now shared). Lens moved below it: new photo (kitchen, 16:9), whole section fits one screen, finding name shows at the point, note in the list beside it (under the photo on phones).
- Verified: prettier, lint (1 existing footer warning), typecheck, build; browser at 1440x720 and 390, no overflow or console errors.
- Not checked: real touch drag, reduced motion, keyboard. The kitchen photo is also used on the renovation walkthrough.

## Run 51 — Lens section light and left-aligned (2026-12-19)

- Owner: banner and lens section blended (both navy); centred heading disliked. Section now sand (`--surface-2`), heading and layout left-aligned to the page container.
- Verified: prettier; browser at 1440x720 and 390, no overflow or console errors. CSS only; lint and build not rerun.

## Run 52 — Gap around lens section (2026-12-19)

- Lens section is now an inset rounded panel with paper background around it. Checked 1440x720 and 390, no overflow. CSS only; lint and build not rerun.

## Run 53 — Lens photo is now a villa interior (2026-12-19)

- Owner: wants a Bahria-style home, and interior (inspection happens inside). Uses `filmStills.interiorDay` (AI concept, labelled as not a real project). Defects repositioned.
- Verified: prettier, lint (1 existing warning), typecheck, build; browser 1440x720 and 390. Real Bahria interior photo would replace it if supplied.

## Run 54 — Cutaway house in the lens section (2026-12-19)

- Owner-supplied AI cutaway (bedroom, bathroom, lounge, kitchen) saved cropped as `public/images/inspection-cutaway.jpg`. Defects drawn at the matching fixtures. Heading and findings sit left, image right; stacked on phones.
- Verified: prettier, lint (1 existing warning), typecheck, build; browser 1440x780 and 390. Real devices and touch drag not checked.

## Run 55 — Compact sections on inspection page (2026-12-19)

- Smaller headings and padding on challenge and walkthrough (scoped to `.inspection-page`). CSS only; lint and build not rerun. Open: owner to decide whether to remove the challenge rows, which repeat the lens section.

## Run 56: section layout and related services

- Owner keeps the "What usually goes wrong" section. Booking form stays unchanged.
- Light sections are inset rounded panels with a gap (owner preferred this over all full width); the navy walkthrough and booking sections run edge to edge.
- Related services (all service pages): plain list with small photos (owner's choice after trying cards, hover stage and magazine layout).

## Run 57: home hero and all inner pages

- Home hero: original typography; bottom placement, line reveal, animated five-service rail on desktop. Area eyebrow removed. Scroll captions are white.
- All inner pages: banner without breadcrumbs or eyebrow, orange italic closing words, content at the bottom (`src/styles/inner-pages.css`). Light sections are inset panels; navy ones are full width. Property detail facts now include purpose and type.
- `components/shared/breadcrumbs.tsx` is no longer imported (kept).
- Passed: typecheck, ESLint (1 existing warning), build. Browser at 1440×720 on services pages, about, contact, real estate, properties, one property, projects, booking; 390 px on inspection and about. No horizontal overflow or console errors.
- Not visually checked: list-your-property, project detail, construction/management/facility pages, device touch, reduced motion, keyboard. Nothing committed.

## Run 58: card grids replaced

- Owner does not want card grids on any inner page.
- Service pages (inspection included): problems and solutions are one draggable comparison (`problem-solver.tsx`); benefits are ink-filling lines (`statement-list.tsx`); process is a drawn rail (`journey-rail.tsx`).
- About: services list (`service-rows.tsx`), principles rail, audience lines. Services: journey rail. Contact: offices without boxes. Renovation and construction solutions reordered to match their problems.
- Kept: team photo grid and property/project listing cards (real items); home unchanged.
- Passed: typecheck, ESLint (1 existing warning), build; browser on management, inspection, about, services, contact. Not viewed: renovation, construction, facility sections; touch drag; reduced motion; keyboard.

- Run 59: compact spacing and light list sections on all inner pages; owner removed the problem comparison from the inspection page only (the lens already covers it).

## Run 60: 3D scenes on service pages

- Owner-supplied renders in `public/images/scenes/`. Construction: scroll builds the house; renovation: torch over before/after room; facility: floors light up on scroll (`services/components/scenes/`).
- Management still uses the old comparison: `care-night` render is a different house from `care-day` and `care-issues` was not supplied. Both need regenerating from `care-day`.
- Passed: typecheck, ESLint (1 existing warning), build; browser desktop all three, phone construction and renovation. Not viewed: facility on phone, reduced motion, keyboard.

- Run 61: one steps design (JourneyRail, vertical beside forms) on home, service, inspection, project, real estate, booking and listing pages. Scroll walkthroughs and 3D scene steps left as they are.

- Run 62: "Our work" folder gallery on /projects from client photos (public/images/work, src/features/projects). Missing photos: study, dining, bathroom, elevation; bedroom thin. Client permission for the Street name not yet confirmed. Two videos unused.

- Run 63: renovation before/after section uses the inspection "Look closer" sand (`--surface-2`); owner rejected the circular torch, replaced with a soft horizontal wipe (Before / Compare / After). Typecheck and ESLint passed; not viewed in a browser.
- Run 64: inspection house cut to its outline with feathered edges (owner: no boxed images). Renovation section rebuilt as points left, labelled before/after drag slider right. Typecheck and ESLint passed; headless screenshots at 1440 (both) and 390 (renovation). Drag, touch and keyboard not tested.

- Run 65: owner picked one warm tone: the "Look closer" sand (#efe8dd). `--surface` now matches it, cream gradients removed, construction render multiplied onto it. Prettier passed; headless 1440 check of home steps and construction scene only.

- Run 66: home sections are inset rounded panels with a gap (same as inner pages). Headless 1440 check.

- Run 67: one section-heading style everywhere, copied from the inspection "Look closer" title (36-64px, weight 500 incl. orange italic). Owner rejected the larger "What we do" scale.

- Run 68: every inner-page section heading now ends in the orange italic accent (shared AccentTitle for data-driven ones). Typecheck passed; headless accent check on 12 routes.

- Run 69: owner disliked sand "How it works" on home: now a compact navy panel (heading left, copy + button right). Headless check at 1440 and 390.

- Run 70: desktop 3D scenes: pin capped at 660px and section padding 32px to remove the empty band above the title.

- Run 71: owner rejected the navy "How it works"; now a centred sand panel (heading, steps, button below). 3D scenes top-aligned on desktop. Disk filled up mid-session; owner freed it.

- Run 72: owner approved the white "From first message to report" panel: all light sections are white panels site-wide (replaces the sand tone); home "How it works" uses the same left-aligned layout.

- Run 73: facility 3D scene moved from navy to the white panel; building clipped to its outline.

- Run 74: owner approved: home service tiles rounded again with spacing (square trial removed), renovation paint roller removed, step text darker.

- Run 75: owner reverted the rounded home service tiles: the square collage is intentional on the home page; keep it.

- Run 76: owner found all-white flat: light sections now alternate sand (--surface-2) and white.

- Run 77: home "How it works" revamped as four stepped photo cards on sand (owner rejected the flat rail in navy, sand and white). Stock photos, illustrative.

- Run 78: stepped photo cards were cut off on the owner screen; now compact: steps list left, one photo right that follows the chosen step (hover, click, focus).

- Run 79: owner chose large typographic steps for home "How it works" (no photo); lines brighten on scroll (CSS only).

- Run 80: home "How it works" is now a scroll-built house (owner renders build-1..4) with four steps beneath; owner rejected the plain typographic list.

- Run 81: owner-generated story renders (public/images/model, one client and consultant; captioned "Illustration") drive "How it works" on home and renovation, construction and management pages. Facility and inspection keep the rail.

- Run 82: owner keeps the story renders but wanted a more creative presentation: illustrative client/Rebuild chat bubbles over each scene and a circular paint-style transition.

- Run 83: owner replaced the square home collage with small rounded service cards in a horizontal scroller with arrows. HomeMotion (parallax) no longer mounted; old .showcase CSS is now unused.

- Run 84: story section extras: client mood meter, typing dots before the reply, pointer tilt on desktop.

- Run 85: home service cards are now tall, square-cornered, 3px apart with text on the photo (owner request; exception to the rounded-photo rule).

- Run 86 (2026-12-19): home service cards are tall, square-cornered, 3px gap. Card-only photo (construction) and crop focus (inspection, construction) in service-showcase.tsx; prettier, tsc, eslint src/features/home pass. Checked 1440 and 390 screenshots of the first cards; cards 5-6, arrows and swipe not checked.

- Run 87 (2026-12-19): StoryScenes (home and renovation/construction/management pages) is now a growing chat panel beside a large scene, step bars under the picture; pointer tilt removed. prettier, tsc, eslint pass; home (1440, 390) and renovation (1440) screenshots, no horizontal overflow. Step-bar clicks, live animation and short viewports not checked.

## Run 88: production polish audit (2026-12-25)

- Removed unreachable components, unused CSS and starter SVGs; tightened wording; no layout change. Report: docs/audits/production-polish-report.md.
- Open for the owner: sample listings, footer disclaimer against "Our work", rate limiting, unused film assets and dependencies.
- Verified: lint, typecheck, build (dummy DATABASE_URL); computed-style comparison on 17 routes at 1440 and 390. Nothing committed.

## Update 2026-12-25: sample listings and projects removed (owner approved)

- Removed the 5 sample listings, 5 sample projects, both `[slug]` detail routes, their data modules and unused styles. Old sample URLs now return 404.
- `/properties` shows approved owner listings or the empty state. Its filters now use the owner-listing options (sale/rent; plot, villa, apartment, commercial).
- Verified locally: lint, typecheck, build, Prettier on src and scripts, `validate:seo`. Not verified: `/properties` with a real database, and no browser check.
- Earlier mentions of sample entries in these documents describe the state before this change.

## Run 89: SEO second pass (2026-12-26)

- Descriptive first line inside hero H1s; new `/locations/[slug]` office pages; FAQs, metadata, sitemap lastmod, GA4 hook (off without ID); construction scene layout shift fixed. Report: docs/seo/implementation-report.md.
- Verified: prettier, lint, typecheck, build (dummy DATABASE_URL), validate:seo, headless 390 and 1432. Not committed; real devices not checked.

## Run 90: labels and email (owner request)

- Removed visible "illustrative / concept / sample / photo credit" labels site-wide, including the footer sentence; owner decision, supersedes earlier disclosure notes. Code comments still record image provenance.
- Public email info@rebuildgroup.net (`contactEmail`): footer, contact, office pages, Organization JSON-LD.

## Run 91: Vercel Web Analytics (owner request)

- Added @vercel/analytics 2.0.1; public pages only; lead forms also call `track`. Verified build and script injection; data not verifiable until deployed with Web Analytics enabled.

## Run 92: WhatsApp button (owner request)

- Floating icon on public pages, number only in the wa.me link; click event tracked. CLAUDE.md rule updated with the exception.

## Run 93: wording (owner request)

- Public copy says "Powered by NK Enterprises" instead of "subsidiary of". Structured data parentOrganization unchanged.

## Run 94: form toasts and lead deletion (owner request)

- Toasts for inquiry and listing forms; submit disabled until hydrated (prevents native reload). Admin can permanently delete a lead (list and detail, confirm dialog, DELETE /api/admin/leads/[id]).
- Verified: lint, typecheck, build, toasts in headless Chrome with a simulated API, DELETE returns 401 signed out. Not tested: a real deletion or the admin screens (no local database).
