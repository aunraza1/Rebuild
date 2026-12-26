# Keyword to page mapping, 2026-12-26

Updates `keyword-to-page-mapping.md` with Google autocomplete evidence and the two office pages. The 425-row list stays in `keyword-intelligence.csv`.

**No search volume, difficulty or ranking position is verified for any keyword.** Priority is editorial.

## Autocomplete evidence

Collected 2026-12-26 from Google's suggest endpoint (`hl=en`, `gl=pk`); raw output in `autocomplete-2026-12-26.json`. A suggestion shows that people type a phrase, not how often.

- Suggested: "home renovation karachi", "home renovation services in karachi", "interior designer karachi dha", "kitchen renovation karachi (price)", "construction company karachi", "construction company bahria town karachi", "construction company dha karachi", "property management company karachi", "facility management companies in karachi", "home maintenance services karachi", "wall seepage treatment in karachi", "roof waterproofing dha karachi", "real estate agents in bahria town karachi", "real estate agents in dha karachi".
- Nothing suggested for "property inspection" with Karachi, Bahria Town or DHA; for any service with "overseas pakistani"; or for most "service + Bahria Town/DHA" phrases.
- Overseas searches cluster on law and complaints ("overseas pakistani property act"), not management.

## Mapping

| URL | Primary keyword | Secondary | Intent | Competitor observation | Priority |
| --- | --- | --- | --- | --- | --- |
| `/` | Rebuild Design & Realty | property services Karachi | brand | none | P1 |
| `/services/construction` | construction company Karachi | grey structure, construction company Bahria Town / DHA | hire | Kapadia: H1 "Construction Company in Bahria Town Karachi", nine service and area pages | P1 |
| `/services/renovation` | home renovation Karachi | interior design, kitchen and bathroom renovation, office renovation | hire | Kapadia has a Bahria Town renovation page | P1 |
| `/services/property-management` | property management for overseas Pakistanis | property management company Karachi, home maintenance services Karachi | hire | Al Saeed has overseas and maintenance pages | P1 |
| `/services/property-inspection` | property inspection Karachi | pre-purchase inspection, seepage and leakage check | book | StructSure publishes prices and area pages | P1 |
| `/services/facility-management` | facility management company Karachi | janitorial, manpower supply | contract | not covered by the five named competitors | P2 |
| `/locations/bahria-town-karachi` (new) | Rebuild Bahria Town office; property services Bahria Town Karachi | listing, buying, building on a plot | local | Kapadia and StructSure have Bahria Town pages | P1 |
| `/locations/dha-karachi` (new) | Rebuild DHA office; renovation and property services DHA Karachi | condition check, extensions | local | few structured DHA pages seen | P2 |
| `/real-estate` | property buying and selling Karachi | real estate agents Bahria Town / DHA | enquire | portals dominate (Zameen, Graana) | P2 |
| `/list-your-property` | sell or rent my property Bahria Town | | submit | portals | P3 |

Competing-page rules: service pages own "service + Karachi"; office pages own the office and "property services + locality"; the Bahria Town and DHA pages do not target individual service head terms.

## Pages evaluated and not built

| Candidate | Decision |
| --- | --- |
| Overseas property management | Covered by `/services/property-management`; a second page would compete with it |
| Home maintenance | Listed only inside property management. Build one if you confirm one-off call-outs |
| Interior design | Real intent. Worth building once you supply your design process, deliverables and which work photos are interiors projects |
| Kitchen renovation | Real, price-led intent. Needs approved project details or cost factors |
| Waterproofing and seepage repair | Not in the official service list. Autocomplete shows demand, so confirm whether you do it |

## Competitors checked (homepages, 2026-12-26)

- kapadiaconstruction.com: construction, grey structure, renovation, maintenance and cost pages, mostly naming Bahria Town.
- structsure.com.pk: inspection; prices shown; Bahria Town, Gulshan and Sea View pages; blog.
- alsaeedpvt.com: national construction and interiors; overseas, maintenance, calculators, guides.
- mamooinpakistan.com: document and attestation services; not a competitor for these services.
- packnmove.pk: did not resolve.

Search results seen through the available tool are US-based and do not show Pakistani rankings.
