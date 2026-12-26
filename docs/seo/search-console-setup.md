# Google Search Console and lead tracking setup

## 1. Verify the site

Preferred: a **Domain property** for `rebuildgroup.net`. Add the TXT record Google gives you in the DNS provider (the site is behind Cloudflare). No code change needed.

Alternative: a **URL-prefix property** for `https://www.rebuildgroup.net/`. Choose "HTML tag", copy only the `content` value into the Vercel variable `GOOGLE_SITE_VERIFICATION`, and redeploy (it is read at build time).

## 2. After deploying this change

1. Sitemaps: submit `https://www.rebuildgroup.net/sitemap.xml`.
2. URL inspection: test the live URL and request indexing for `/`, the five service pages, both office pages and `/real-estate`.
3. Read the inspection verdict for `/`. "URL is unknown to Google" means discovery; "Crawled - currently not indexed" means content or authority; a block or `noindex` means a technical fault to report.
4. In Cloudflare, confirm no bot rule, challenge or "block AI bots" setting challenges verified Googlebot. A crawl with a Googlebot user agent passed, but it cannot imitate Google's own addresses.
5. Check weekly for the first month: Pages report, then Performance queries.

Indexing also depends on outside signals: claim both Google Business Profiles with the website link, and link the site from your social profiles.

## 3. GA4

1. Create a GA4 property and a web stream for `https://www.rebuildgroup.net`. Keep Enhanced measurement on (it records page changes).
2. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-...` in Vercel and redeploy. Until then no analytics script loads.
3. Mark `generate_lead` as a key event and register `lead_type` as a custom dimension.
4. Link Search Console to the property.

| `lead_type` | Sent after the server accepts |
| --- | --- |
| `consultation` | the form on `/book-consultation` |
| `property_inquiry` | any other inquiry form |
| `property_listing` | `/list-your-property` |

No form values are sent. The floating WhatsApp button sends `whatsapp_click`; mark it as a key event too. There are no phone links.

Decide before enabling: whether you need a privacy page and consent notice. The site has neither.

## 4. Google Business Profile

- One profile per office, only if it is staffed, signed and open to visitors.
- Name exactly as on the signage; address exactly as on the site.
- Website: the matching `/locations/...` page.
- Categories: choose from your main revenue service (for example construction company or property management company).
- Add real photos of the office exterior, signage, interior and team. None of these exist on the site yet.
- Ask real clients for reviews; offer nothing in return.
- More detail: `local-seo-checklist.md`.

## 5. Vercel Web Analytics

`@vercel/analytics` is installed and loads on public pages only, not `/admin`. Enable Web Analytics for the project in the Vercel dashboard, then deploy. Page views work on every plan; the `generate_lead` custom event appears only on paid plans.
