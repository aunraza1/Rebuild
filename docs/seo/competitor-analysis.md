# Competitor analysis

Observed 2026-12-25. Method: polite page fetches of server HTML, robots.txt and sitemaps (JavaScript-rendered content not executed), plus the web search tool (see `serp-analysis.md`). Evidence types: **O** observed on the page or in search, **C** competitor's own claim (not verified by us), **I** inferred. No traffic, ranking, volume or backlink-count data was available, so none is given. No competitor text is to be reused.

## Key findings

1. **Production has no robots.txt or sitemap** (O): `https://www.rebuildgroup.net/robots.txt` and `/sitemap.xml` both return 404. Source may have changed since the last deploy.
2. **Rebuild did not surface in any search run**, including a brand query (O, search tool only). This does not prove it is absent from Google's index; check Search Console.
3. **Inspection and overseas-owner care have dedicated specialists**: StructSure, Karvaan92, Wahan (O). Rebuild's advantage is one team from inspection to repair to management (I).
4. **Maintenance competitors win on page breadth** (service x area pages, guides, FAQs, published rates) (O). Copying the breadth with thin pages is not advisable (I).
5. **ForiFix's blog appears compromised** (O): its sitemap lists many foreign-language casino posts and the home page links to a casino domain. Do not seek links from it or imitate it.
6. **Rebuild service titles omit the location** (O), e.g. "Property Inspection & Assessment | Rebuild Design & Realty". Most competitor titles pair service with "Karachi".
7. **Rebuild's home title and meta name only Bahria Town** (O), although the business also has a DHA office.

## Rebuild baseline (production)

| Item                                                 | Observed                                                                                              |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Home title                                           | Rebuild Design & Realty — Renovation, Construction & Property Services, Bahria Town Karachi           |
| Home H1                                              | "Your property, in one capable team." (no service or location term)                                   |
| Service H1s                                          | Brand lines, e.g. "Know before you own.", "Reimagine. Redesign. Rebuild."                             |
| Words (home / inspection / renovation / real estate) | ~846 / ~1,034 / ~878 / ~545                                                                           |
| Structured data                                      | `Organization` only (name, parent); no address, LocalBusiness, Service, BreadcrumbList                |
| Social metadata                                      | No `og:title` on home, real estate, properties, projects, about; present on inspection and renovation |
| FAQs                                                 | Visible FAQ sections on the pages checked; no FAQ markup                                              |
| Robots / sitemap                                     | 404 / 404                                                                                             |
| Sample listings                                      | `/properties/sample-*` are live but `noindex` (checked one)                                           |
| Apex                                                 | `rebuildgroup.net` 308 to `www`                                                                       |

## Named candidates

| Site                                                     | Status                         | Scale (sitemap)                                     | Title / H1                                                                                                                                   | Schema                                                                         | Verdict                                                                                                  |
| -------------------------------------------------------- | ------------------------------ | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| [homeexperts.pk](https://www.homeexperts.pk)             | Live, relevant                 | 36 URLs                                             | "Home Services Karachi \| Electrical, Plumbing & Home Maintenance \| Home Experts" / "Professional Home Services in Karachi You Can Rely On" | LocalBusiness, FAQPage, AggregateRating, Service, BreadcrumbList               | Strongest small-site model; overlaps maintenance, interiors                                              |
| [karachirepairs.com](https://karachirepairs.com)         | Live, relevant                 | 673 page URLs excluding images, plus a post sitemap | "Karachi Repairs \| Electrical, Plumbing, AC & Renovation" / "Maintenance, Repair & Renovation in Karachi"                                   | LocalBusiness, Service, OfferCatalog, BreadcrumbList; FAQPage on service pages | Broadest footprint; overlaps renovation, construction, maintenance                                       |
| [doctormaintenance.co](https://www.doctormaintenance.co) | Live, relevant                 | No robots.txt or sitemap (404)                      | "Doctor Maintenance — Complete Home & Building Maintenance Solutions" / "Complete Property Maintenance. Engineered for Peace of Mind."       | None                                                                           | Overlaps maintenance, civil, waterproofing                                                               |
| [forifix.pk](https://www.forifix.pk)                     | Live; blog appears compromised | 1,140 sitemap entries (includes spam)               | "ForiFix - Professional Home Maintenance Services in Karachi" / no H1                                                                        | Organization, WebPage, Breadcrumb                                              | Weak; ~145 words of server text on checked pages                                                         |
| [homefitters.pk](https://www.homefitters.pk)             | Live, relevant                 | 34 URLs                                             | "Home Fitters Renovation and maintenance company in Karachi"                                                                                 | None                                                                           | Overlaps renovation, construction, AMC; dated HTML                                                       |
| [theservicexpert.com](https://www.theservicexpert.com)   | Live, partial overlap          | 1 URL                                               | "The Service Expert \| AC Repair, Plumbing, Fumigation & Cleaning in Karachi" / "Reliable Home Services You Can Trust."                      | LocalBusiness, FAQPage, AggregateRating, OfferCatalog                          | One-page trades site; low priority. Canonical and sitemap use the apex, which returned 308 to our client |

### Home Experts

- **Description** (O): reliable home services across Karachi: electrical, plumbing, repair, maintenance.
- **Architecture** (O): `/services/{service}` (8), `/areas/{area}` (DHA, Gulshan-e-Iqbal), `/blog/{question-or-problem}`, `/reviews`, `/gallery`. Home links to 23 internal URLs.
- **Depth** (O): home ~2,100 words; service ~1,280; DHA area ~2,080 with local problems, charges, sub-areas, FAQ; seepage guide ~1,230.
- **Headings** (O): service H1 "Home Maintenance in Karachi"; H2s cover overview, reasons to choose, areas, quote form, FAQs, related services.
- **Acquisition** (O): WhatsApp with prefilled text, phone, forms, photo/video reviews, Instagram, Facebook. Claims 4.8 average, 500+ customers (C).
- **Gap for Rebuild** (I): no inspection report, management, construction or real estate. Self-marked-up ratings are ineligible for review stars on local business pages; do not copy.

### Karachi Repairs

- **Description** (O/C): registered SMC-Private company; electrical, plumbing, AC, carpentry, handyman, renovation across Karachi.
- **Architecture** (O): `/services/{category}/{service}/`, `/covered-areas/{area}/` (includes DHA, Clifton, Bahria Town), many legacy flat `/{service}-in-{area}/` pages, `/blog/`. Unrelated lines (IT, glasses, toy repair) dilute focus (I). Home links to ~670 internal URLs.
- **Depth** (O): renovation ~7,600 words with H2s on cost, older properties, phasing, materials, mistakes, process; maintenance ~7,100 with contracts and FAQs; home ~4,500 with annual care plans, renovation budget planner, maintenance calendar, health check. Clifton electrical page has no H2 and templated copy.
- **Acquisition** (O): phone in titles/descriptions, WhatsApp, forms, on-page estimate tools, YouTube, LinkedIn, social.

### Doctor Maintenance

- **Architecture** (O): `/services/{service}` (12), `/projects`, `/about`, `/contact`.
- **Depth** (O): home ~1,650; civil page ~1,870; waterproofing ~1,240; projects ~1,350 with before/after.
- **Acquisition** (O): problem-specific prefilled WhatsApp links (AC, leakage, electrical, seepage).
- **Weaknesses** (O): no canonical, sitemap, robots.txt or JSON-LD on pages checked.

### ForiFix

- Service URLs by category include cleaning, pest control, renovation, painting, waterproofing, packing and moving (O). Service pages have no H1 (O). FAQ sends visitors to Facebook (O).

### Home Fitters

- **Architecture** (O): `/renovation/`, `/maintenance/`, `/construction/` `.html` pages, AMC page, FAQ, blog. Home links to 35 internal URLs and outbound to a partner contractor site.
- **Depth** (O): home ~1,580; home renovation ~1,460; construction and AMC ~360.
- **Weaknesses** (O): no canonical on most pages, no JSON-LD, no Open Graph, keyword-stuffed titles with "No. 1".
- **Acquisition** (O): offers a field-supervisor visit for inspection and estimate; WhatsApp; social.

### The Service Expert

- Single page (~410 words) with published "common service rates", FAQ, WhatsApp booking; meta description claims a 4.7 Google rating (C).

## Additional competitors by service

"Fetched" means the home page or stated page was retrieved; "search only" means a search result was seen and nothing was verified.

### Property inspection and valuation

| Competitor                                                                  | Evidence       | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [StructSure Pakistan](https://structsure.com.pk)                            | Fetched        | Closest direct competitor. H1s "Pakistan's First Home Inspection Company" (C) and a "Buying a House in Karachi?" question. Publishes prices from Rs. 50,000 standard / Rs. 75,000 premium; shows a PEC badge and names a registered civil engineer; the explicit registration stated is Western Australian building practitioner registration with Engineers Australia membership (C; re-checked 2026-12-25). No explicit PEC registration statement was confirmed. Area pages incl. [Bahria Town Karachi](https://structsure.com.pk/house-inspection-in-bahria-town-karachi/) (~620 words, no meta description). PECS-area content sits at `/areas-we-serve/`. No LocalBusiness/Service/FAQPage schema on pages checked |
| [Karvaan92](https://karvaan92.com/inspection)                               | Fetched        | National portal. ~3,200-word inspection page with tiered checks, FAQPage, Service, Offer schema; states pre-purchase from PKR 5,000 (3 marla) (C)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| [Mahir Company](https://mahircompany.com)                                   | Fetched (home) | On-demand app; very large sitemap (36,000+ entries); a home-inspection page appeared in search, aimed at Lahore                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [ICONS Valuation](https://icons.com.pk/property-valuation-services/karachi) | Search only    | Dedicated Karachi valuation page                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| [Zameen Z-Value](https://www.zameen.com/z-value/)                           | Search only    | Free online estimator; competes for "what is my property worth"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

### Renovation and interiors

| Competitor                                          | Evidence | Notes                                                                                                                                                                                                         |
| --------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Zafiro Homes](https://zafirohomesdesignstudio.com) | Fetched  | DHA studio. LocalBusiness, Service, FAQPage schema; 77 sitemap entries incl. images; strong [kitchen BOQ cost guide](https://zafirohomesdesignstudio.com/kitchen-renovation-cost-karachi-boq/) (~3,100 words) |
| [Design Norms](https://designnorms.com)             | Fetched  | "Interior Designer in Karachi" targeting; DHA-specific blog and image naming; LocalBusiness schema                                                                                                            |
| [K Interiors](https://realkinteriors.com)           | Fetched  | DHA; furniture shop plus turnkey; claims since 1970 (C)                                                                                                                                                       |
| [Haris Engineers](https://harisengineers.com)       | Fetched  | 10-URL site; turnkey villas and interiors; thin (~360 words)                                                                                                                                                  |

### Construction

| Competitor                                                                                        | Evidence       | Notes                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Naffees & Sons](https://nfsons.com)                                                              | Fetched        | Claims since 1972 (C). Cost guide per plot size, calculators, [Bahria Town cost guide](https://nfsons.com/blog/house-construction-cost-bahria-town-karachi-2025) (~3,000 words, FAQPage, Article). Best content model observed |
| [Elite Construction](https://eliteconstruction.com.pk/house-construction-company-in-bahria-town/) | Fetched        | Dedicated Bahria Town page (~1,900 words) with cost per sq ft, contract questions, checklist; 343 sitemap entries                                                                                                              |
| [ACCO](https://acco.com.pk)                                                                       | Fetched (home) | Lahore-led; large cost-guide library; a template for content, weak local rival                                                                                                                                                 |

### Property management and overseas property care

| Competitor                                             | Evidence                         | Notes                                                                                                                             |
| ------------------------------------------------------ | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| [Wahan](https://wahan.app/karachi/)                    | Fetched                          | Overseas-only photo visits, US$49 per visit (C); Karachi page, Urdu version, sample report, owner guides; FAQPage, Service, Offer |
| [Karvaan92 home care](https://karvaan92.com/home-care) | Fetched                          | Five care packages, visit evidence, FAQ; ~2,200 words                                                                             |
| [RentEdge](https://rentedgepk.com)                     | Fetched                          | Tenant placement to rent collection for owners abroad; no title or meta description; 8 URLs                                       |
| [Makaan in Pakistan](https://www.makaaninpakistan.com) | Fetched                          | DHA/Clifton/Bahria agency with `/overseas`, transfer and gift-deed pages; ~16 words in server HTML                                |
| [Time2Rent](https://time2rent.net)                     | Fetched                          | Islamabad-led rentals and management                                                                                              |
| [YourSayyah](https://yoursayyah2.odoo.com)             | Search only (fetch returned 429) | Proxy inspection and upkeep for diaspora (C)                                                                                      |

### Facility management

| Competitor                                                                            | Evidence    | Notes                                                                                             |
| ------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------- |
| [Super Power](https://superpowerfacility.com/facility-management-services-in-karachi) | Fetched     | Service x city URLs, LocalBusiness/Service schema, quote page                                     |
| [Feroza Enterprises](https://ferozaenterprises.com.pk)                                | Fetched     | Claims since 1996 and ISO 9001/14001/45001 (C); per-service pages, clients and completed projects |
| [Industrial Tech](https://industrialtech.com.pk)                                      | Fetched     | Civil/MEP contractor; GeneralContractor, FAQPage schema                                           |
| Mega Facility Management, SwiftCare                                                   | Search only | Established providers per search snippets                                                         |

### Real estate

Search results were dominated by **Zameen agency profiles** and Graana agency pages (Royal Homes, Reehaish, Salman Estate, Estate Bank, Imtiaz Enterprises and others; search only). Independent agency sites were rarely returned. Portals are better treated as distribution channels than as pages to outrank (I).

### Shifting (not a listed Rebuild service)

[Karachi Packers](https://karachipackers.pk) (fetched: since 2012 (C), from Rs. 25,000, cost question, case studies, area routes), OLX classifieds, and ForiFix. **`services.ts` lists no shifting service, so do not create a shifting page** unless the owner confirms it.

## What Rebuild can explain better (I)

- A sample inspection report: what is checked, how findings are recorded, limits of a visual inspection.
- The inspection to estimate to repair to management path, with internal links between those pages.
- Overseas owners: access, visit reporting, approvals and expenses, only as operations actually work.
- Bahria Town and DHA specifics from real jobs; two verifiable office addresses.
- Cost drivers and how quotes are built, without publishing unapproved prices.
- Credentials, team and real projects. Competitors lead with engineer registration, years and reviews; Rebuild should state only what the owner verifies.

## Acquisition and backlink opportunities

All are unexecuted, need owner authorisation for account actions, and have unknown link value (many directory links are nofollow).

| Opportunity                                                                                                                                                                   | Why                                              | Evidence    |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ----------- |
| Google Business Profile for both offices; Bing Places                                                                                                                         | Local and map discovery                          | I           |
| Zameen and Graana agency profiles                                                                                                                                             | Dominate real estate queries                     | O           |
| NK Enterprises website link to Rebuild                                                                                                                                        | Verified parent company; check a site exists     | I           |
| [UrduPoint business directory](https://www.urdupoint.com/business/directory/144/engineers-contractors.html), [AngloINFO Karachi](https://www.angloinfo.com/karachi/directory) | Accept listings per search summary               | Search only |
| Houzz professional profile                                                                                                                                                    | Karachi architecture/interior firms appear there | O           |
| Clutch, GoodFirms, Mustakbil company profiles                                                                                                                                 | Appear for management and interiors queries      | O           |
| Supplier, society and client mentions from real projects                                                                                                                      | Relevant local links                             | I           |
| Original guides (inspection checklist, overseas owner guide) pitched to Pakistani property media and diaspora forums                                                          | Zameen forum threads show owner demand           | I           |

Avoid paid link lists, mass directory submissions, comment or "profile" spam, and self-made rating markup.

## Inaccessible or limited

- `yoursayyah2.odoo.com` home: HTTP 429; not retried.
- `tradexinternational.com.pk`: did not resolve.
- `theservicexpert.com` apex: 308; data taken from `www`.
- JavaScript-rendered content, off-site profiles, reviews and backlink indexes were not examined.
