# Baseline audit, 2026-12-26

Production: https://www.rebuildgroup.net. Code audited: commit `3fa26c7` (clean working tree), Next.js 16.5.1 App Router with Cache Components. This follows the 2026-12-25 audit (`seo-audit.md`), whose fixes are now live.

## Crawl (Googlebot user agent, from the sitemap plus internal links)

| Check | Result |
| --- | --- |
| Sitemap URLs | 12, all 200 |
| Canonicals | self-referencing, absolute, www |
| `X-Robots-Tag`, robots meta | none on public pages |
| Titles and descriptions | present and unique |
| `http://` and apex | 308 to `https://www` (the `http` apex takes two hops) |
| `/services` | 307 to `/` |
| Legacy service URLs, trailing slash | 308 |
| `/services/x`, `/projects/x` | 404 |
| `/properties` | 200, `noindex` while it has no listing, not in sitemap |
| `robots.txt` | allows all except `/api/` |
| `lastmod` | none |
| Delivery | behind Cloudflare |

Server HTML versus rendered DOM: title, canonical and H1 matched on the seven pages rendered (home, five services, real estate). Headings, copy and links are in the server HTML.

Findings: every service H1 was a slogan; home, about, contact and real estate also lacked a descriptive H1; no office pages; the footer disclaimer called all photography illustrative, which contradicts `/projects`; no analytics or Search Console verification hook.

Indexing: your `site:rebuildgroup.net` search returned nothing. That can only be diagnosed in Search Console; no technical block was found.

## Performance, production (headless Chrome lab, one run each)

Mobile: 390 px, 4x CPU, 150 ms, 1.6 Mbps. Desktop: 1440 px, 10 Mbps. Not Lighthouse (not installed) and not PageSpeed Insights (API quota exhausted). INP cannot be measured in a lab run. No field data.

| Page | Mobile LCP | Mobile CLS | Desktop LCP | Desktop CLS |
| --- | --- | --- | --- | --- |
| `/` | 2.0 s | 0.013 | 2.3 s | 0.000 |
| property-inspection | 2.1 s | 0.001 | 1.2 s | 0.003 |
| renovation | 2.7 s | 0.011 | 1.2 s | 0.004 |
| construction | 2.5 s | 0.098 | 1.2 s | 0.055 |
| property-management | 2.5 s | 0.019 | 1.3 s | 0.008 |
| facility-management | 3.4 s (2.8 s on a second run) | 0.014 | 1.3 s | 0.005 |
| `/real-estate` | 2.4 s | 0.000 | 1.1 s | 0.005 |
