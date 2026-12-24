# SEO audit: rebuildgroup.net

- **Observed:** live https://www.rebuildgroup.net, 2026-12-25 (PKT). Server HTML, HTTP headers and headless Chrome.
- **Evidence type:** observed unless marked _inferred_.
- **Version caveat:** the working tree held uncommitted production-polisher changes that were not live. Production matched the previous `about` metadata (`HEAD`). Re-crawl after the next deploy.
- **Method limits:** no Search Console, analytics or field data. No forms were submitted and no write APIs were called.

## Verdict

Pages are prerendered, server-rendered and carry unique titles and descriptions. The main gaps are discovery (no robots.txt or sitemap, relative canonicals), 200 responses for unknown slugs, service pages that show nothing without JavaScript, a film that downloads about 20 MB on desktop before any scroll, and very thin entity and social markup. No search visibility was observed.

## Findings

| #   | Severity | Finding                                                                                                                                                                                                                                           | Evidence                                                                                                                                 | Fix (detail in technical-seo-report.md)                                                                |
| --- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 1   | High     | `/robots.txt` and `/sitemap.xml` return 404                                                                                                                                                                                                       | Direct requests                                                                                                                          | Add `app/robots.ts`, `app/sitemap.ts`                                                                  |
| 2   | High     | Canonicals are relative (`href="/"`, `href="/about"`); no `metadataBase`                                                                                                                                                                          | All crawled pages                                                                                                                        | Set `metadataBase` to the www host                                                                     |
| 3   | High     | Unknown slugs under `/services`, `/projects`, `/properties` return **200** on the first requests, then 404 once cached                                                                                                                            | `zz-audit-1`: services 200, 404, 404; projects and properties 200, 200, 404. All carry `noindex`. `/nope-xyz` is a correct 404           | Return 404 from `proxy.ts`                                                                             |
| 4   | High     | Service pages are blank without JavaScript: the whole `<main>` is in `<div hidden id="S:0">`                                                                                                                                                      | `/services/renovation`, JS off: H1 not visible, 634 characters visible (menu and footer). Same markup on `/services/property-inspection` | Remove the page-level `<Suspense>` around static service content                                       |
| 5   | High     | Home film fetches every frame on load, without scrolling                                                                                                                                                                                          | Desktop: 288 requests, 19,978 KB within 8 s. Throttled mobile: 2.3–3.0 MB after 20 s and still downloading                               | Start on first scroll/intent; respect Save-Data                                                        |
| 6   | High     | Film frames and public images are served `max-age=0, must-revalidate`                                                                                                                                                                             | `/film/v2/d/000.webp` headers                                                                                                            | Long-lived `Cache-Control` for versioned paths                                                         |
| 7   | High     | Titles, descriptions and copy position the business as Bahria Town only, although there is also a DHA Karachi office                                                                                                                              | Home title and description, About, Contact, Real Estate, Properties                                                                      | Rewrite to include both offices without claiming wider coverage (content owner)                        |
| 8   | Medium   | Structured data is one bare `Organization` (name and parent only): no url, logo, addresses or services                                                                                                                                            | JSON-LD on every page                                                                                                                    | Add LocalBusiness per office, Service per service page                                                 |
| 9   | Medium   | No Open Graph or Twitter image anywhere; home, About, Contact, Real Estate, Projects and the other non-service pages have no OG tags at all                                                                                                       | Meta scan                                                                                                                                | `opengraph-image`, root `openGraph` defaults                                                           |
| 10  | Medium   | `/properties` has **0 internal links** (orphan) and shows only sample listings; it is indexable                                                                                                                                                   | Crawl of 21 URLs; no owner listings rendered                                                                                             | Set `noindex` and leave out of the sitemap until real listings exist, then link it from `/real-estate` |
| 11  | Medium   | Home title is 91 characters; renovation title 69; several descriptions 176–186                                                                                                                                                                    | Crawl                                                                                                                                    | Shorten (_inferred_: likely truncated in results)                                                      |
| 12  | Medium   | Portfolio photographs have empty `alt` (14 of 16 images on `/projects`)                                                                                                                                                                           | `work-reel.tsx` uses `alt=""` in labelled buttons: acceptable for accessibility, lost for image search                                   | Use `${folder.alt}, photo n`                                                                           |
| 13  | Medium   | Layout shift of 0.30 in 1 of 3 mobile runs on `/services/property-inspection`                                                                                                                                                                     | Lab                                                                                                                                      | Reproduce and reserve space                                                                            |
| 14  | Low      | `http://rebuildgroup.net` takes two 308 hops (https apex, then www)                                                                                                                                                                               | Headers                                                                                                                                  | Optional Vercel domain setting (owner)                                                                 |
| 15  | Low      | Heading jumps from H1 to H3 on `/book-consultation` and `/list-your-property`                                                                                                                                                                     | Heading outline                                                                                                                          | Add an H2 or change the step heading level                                                             |
| 16  | Low      | About 58.7 MB of apparently unreferenced film files in `public/film` (`d`, `m`, `p`, `pl`, `v2/m`, `start.webp`, `poster.webp`, `villa-desktop.mp4`), 61.8 MB with `models/villa.glb` and `env/sky_1k.hdr` (measured from file sizes, 2026-12-25) | Source search                                                                                                                            | No page-speed effect; owner to decide on removal                                                       |

## Route inventory (live, without JavaScript)

All return 200 with one H1, `lang="en"`, one canonical (relative) and no broken internal links or fragments.

| Route                           | Title length | Description length | Robots                        | Words   | Pages linking in | Note                                           |
| ------------------------------- | ------------ | ------------------ | ----------------------------- | ------- | ---------------- | ---------------------------------------------- |
| `/`                             | 91           | 186                | index                         | 789     | 21               | No OG                                          |
| `/about`                        | 34           | 180                | index                         | 646     | 21               | No OG                                          |
| `/contact`                      | 36           | 176                | index                         | 620     | 21               | No OG                                          |
| `/real-estate`                  | 37           | 143                | index                         | 513     | 21               | No OG                                          |
| `/projects`                     | 46           | 130                | index                         | 322     | 21               | `?space=` variants canonicalise to `/projects` |
| `/book-consultation`            | 45           | 95                 | index                         | 300     | 21               |                                                |
| `/list-your-property`           | 45           | 159                | index                         | 344     | 2                | Weakly linked                                  |
| `/properties`                   | 43           | 92                 | index                         | 405     | 0                | Orphan, samples only                           |
| `/services/property-inspection` | 58           | 123                | index                         | 994     | 21               | OG without image                               |
| `/services/renovation`          | 69           | 121                | index                         | 827     | 21               | OG without image                               |
| `/services/construction`        | 52           | 131                | index                         | 783     | 21               | OG without image                               |
| `/services/property-management` | 45           | 114                | index                         | 801     | 21               | OG without image                               |
| `/services/facility-management` | 45           | 135                | index                         | 789     | 21               | OG without image                               |
| `/properties/sample-*` (5)      | 41–52        | 69–80              | noindex, follow               | 404–429 | 1–5              | Correctly excluded                             |
| `/projects/sample-*` (5)        |              |                    | noindex, follow (one checked) |         | 0                | Not linked from any crawled page               |
| `/admin`, `/admin/login`        |              |                    | noindex, nofollow             |         |                  | `/admin` 307 to `/admin/leads`                 |

Words are counted from all server HTML, including hidden streamed blocks, header and footer.

**Hosts and redirects:** apex and http 308 to `https://www`. HSTS is set. `/about/` 308 to `/about`. `/services` 307 to `/`. `/About` 404.

**Rendering and media:** text content is in the server HTML. Home, About and Projects stay readable without JavaScript; service pages do not (finding 4). No `<video>` is rendered. One 2D `<canvas>` (home film). No Three.js import exists in `src`, so there is no live 3D cost. All images have an `alt` attribute. GSAP scroll reveals did not affect the server HTML.

## Performance baseline (LAB, not field)

Headless Chrome on a local machine against production, cold cache. Mobile: 412×823, DPR 1.75, 4× CPU, 150 ms latency, 1.6 Mbps down (DevTools throttling, **not** Lighthouse, so no score). Median of 3 runs.

| Route                           | TTFB ms | FCP ms | LCP ms | CLS (3 runs) | Blocking time ms* | KB at 20 s | Requests |
| ------------------------------- | ------- | ------ | ------ | ------------ | ----------------- | ---------- | -------- |
| `/`                             | 358     | 2076   | 3496   | 0 / 0 / 0    | 101               | 3118       | 170      |
| `/services/renovation`          | 289     | 1856   | 1856   | 0 / 0 / 0    | 79                | 450        | 35       |
| `/services/property-inspection` | 286     | 1796   | 1796   | 0 / 0.30 / 0 | 130               | 922        | 41       |
| `/real-estate`                  | 292     | 2040   | 2056   | 0 / 0 / 0    | 41                | 648        | 39       |
| `/projects`                     | 377     | 1848   | 2128   | 0 / 0 / 0    | 109               | 537        | 33       |
| `/contact`                      | 289     | 1888   | 2020   | 0 / 0 / 0    | 46                | 397        | 33       |

\*Sum of long-task time over 50 ms after FCP. Home LCP element is the H1 accent text.

Desktop (1350×940, unthrottled, **single run**):

| Route                           | LCP ms                       | KB at 8 s | KB after scrolling |
| ------------------------------- | ---------------------------- | --------- | ------------------ |
| `/`                             | 592                          | 20,497    | 21,517             |
| `/services/renovation`          | 448                          | 607       | 1102               |
| `/services/property-inspection` | 416                          | 1138      | 1265               |
| `/real-estate`                  | 508                          | 1469      | 1539               |
| `/projects`                     | 448                          | 719       | 741                |
| `/contact`                      | 4432 (outlier, not repeated) | 508       | 528                |

**Field data:** none. PageSpeed Insights API returned 429 (daily quota), so no CrUX data or Lighthouse score was obtained. Lighthouse is not installed and was not added. INP was not measured.

## Search visibility

Queries on 2026-12-25 with the available web search tool (US-only, not Google): `site:rebuildgroup.net` and `"Rebuild Design & Realty" Bahria Town Karachi`. Neither returned the site; results were unrelated similarly named firms. This does **not** prove the site is absent from Google. Indexation, queries and positions need Search Console (owner action).

## Not verified

- Rich Results Test and social-card debuggers (not run).
- Whether a `*.vercel.app` production alias serves an indexable duplicate (alias not known; check in Vercel).
- Google Business Profile and Maps listings for either office.
