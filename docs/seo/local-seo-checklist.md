# Local SEO checklist

Observed 2026-12-25. Evidence labels: **observed** (seen in the repository, live site or a fetched page), **competitor** (a business's own claim), **inferred** (our judgement). Nothing here has been actioned on any external account. Google and directory policies change; recheck the source before acting.

## 1. Current state

Production as observed before this work. The working tree now adds `LocalBusiness` markup for both offices (not deployed).

| Item                                                       | Finding                                                                                    | Evidence                                             |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| Offices                                                    | Bahria Town Karachi and DHA Phase VI, addresses in `src/config/contact.ts` and on /contact | observed: repo, https://www.rebuildgroup.net/contact |
| Phone, email, hours, social links on /contact              | None                                                                                       | observed: live page                                  |
| Structured data                                            | `Organization` only, with `parentOrganization` NK Enterprises; no `telephone`              | observed: live HTML, `src/app/layout.tsx`            |
| Apex domain                                                | rebuildgroup.net returns 308 to https://www.rebuildgroup.net/                              | observed                                             |
| Map links                                                  | Address _searches_, not links to business profiles                                         | observed: `contact.ts`                               |
| Existing Google profiles, directory listings, social pages | None found by web search. This does not prove none exist: Maps could not be inspected      | observed (limited)                                   |

## 2. Decide the name first (blocks every listing)

Four strings are in play: **Rebuild Design & Realty** (site, header, schema), **Rebuild Group** (owner), **rebuildgroup.net** (domain), **NK Enterprises** (parent).

- Google: the profile name "should reflect your business's real-world name" as on signage, website and stationery, with no added keywords ([guidelines](https://support.google.com/business/answer/3038177?hl=en)). Video verification requires the name on a permanent sign to match the profile ([help](https://support.google.com/business/answer/14271705?hl=en)).
- Recommendation (inferred): use **Rebuild Design & Realty** if that is, or will be, on both office signs and paperwork. It matches the whole live site. Treat "Rebuild Group" as an informal short name; if the owner wants it publicly, it can go in schema `alternateName`. If the owner wants "Rebuild Group" to be the real name, change signs, stationery, site and listings together, before creating profiles.
- NK Enterprises: mention as parent in descriptions and schema only. Never as part of the listing name.
- "Rebuild Group" is also used by unrelated firms abroad (for example a [US restoration firm](https://directory.yext.com/en/the-rebuild-group-2072817130) and a [rebuild.group domain](https://ca.trustpilot.com/review/rebuild.group)), so it is a weaker brand search term (inferred).

## 3. NAP record (copy exactly everywhere)

| Field                                 | Bahria Town                                                                            | DHA                                                        |
| ------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Name                                  | [owner decision, section 2]                                                            | same                                                       |
| Address line                          | Office No. 403, 4th Floor, Plot No. 239-B, Commercial Lane No. 12, Midway-B Commercial | Plot No. 6-C, Nishat Commercial, Lane No. 7, Phase VI, DHA |
| Area / city                           | Bahria Town Karachi, Karachi, Pakistan                                                 | DHA, Karachi, Pakistan                                     |
| Website                               | https://www.rebuildgroup.net/contact                                                   | https://www.rebuildgroup.net/contact                       |
| Phone                                 | See section 4                                                                          | See section 4                                              |
| Postal code, floor at DHA, hours, pin | [owner to supply; do not guess]                                                        | [owner to supply]                                          |

Spell "Phase VI" and "Midway-B" the same way each time. Use the www URL.

## 4. The no-phone rule

- Google allows a phone number **or** a website that represents the location ([guidelines](https://support.google.com/business/answer/3038177?hl=en)). The rule therefore does not block a profile. A number is not needed on the site, in schema, or (on that wording) on the profile.
- Costs (inferred): no Call button, so calls cannot be a local conversion; phone or SMS verification is not available; many directories ask for a number; users may suggest one.
- Recommended default: no number anywhere; website field points to /contact; track consultation and contact form submissions.
- Owner option: a dedicated business number entered only on the Google profile. This would show it publicly and conflicts with "never display the owner's phone number" if it is the owner's line. Needs an explicit owner decision.
- The working tree removes the WhatsApp URL from `contact.ts` (not deployed). If a WhatsApp link is ever added, the number becomes visible in the link.

## 5. Google Business Profile

Eligibility for each office (all must be true, otherwise do not list it): real premises you operate from, permanent signage with the business name, your staff there during stated hours, customers received there. Virtual offices and unstaffed co-working spaces are not eligible.

- [ ] Confirm the above for each office separately.
- [ ] Search Maps for existing or auto-generated profiles at both addresses; claim rather than duplicate. One profile per location.
- [ ] Create under an owner-controlled business Google account; add agency or staff as managers, never as sole owner.
- [ ] Profile type: storefront with address shown, plus service areas only where you actually travel (hybrid).
- [ ] Categories: as few as possible, describing what the business _is_. Confirm each in the live picker (no official public list was verified).

| Role                | Candidate                                                         | Use if                                                  |
| ------------------- | ----------------------------------------------------------------- | ------------------------------------------------------- |
| Primary             | Construction company                                              | Construction and renovation are the main revenue        |
| Primary alternative | Interior designer                                                 | Interiors and renovation dominate                       |
| Secondary           | Interior designer, Remodeler                                      | Actually delivered                                      |
| Secondary           | Real estate agency                                                | The office handles sales or rentals (name not verified) |
| Secondary           | Property management company, Building inspector or Home inspector | Actually delivered; name not verified for the first     |

Candidate names come from [third-party category lists](https://localdominator.co/google-business-profile-categories/). Both offices should share a primary category unless their work truly differs.

- [ ] Services: enter the site's six service lines with the same wording (Property Inspection & Assessment; Renovation, Remodeling & Interior Solutions; Construction & Development; Property Management; Facility Management; Real Estate). No prices unless agreed.
- [ ] Description (draft, edit to fact): "Property inspection, renovation, interiors, construction, property management, facility management and real estate in Karachi. A subsidiary of NK Enterprises."
- [ ] Hours: real staffed hours only.
- [ ] Verification: expect video. Live, continuous, unedited, at least 30 seconds, recorded on a phone: street and surroundings, permanent sign with the name, proof of management such as unlocking the office. Keep other people's faces and ID or bank numbers out ([help](https://support.google.com/business/answer/14271705?hl=en)).
- [ ] After verification: send both profile links to the developer to replace the address-search `mapUrl` values and add `LocalBusiness` data per office (address, url, no telephone).

## 6. Maps competitors

Google Maps itself was **not** inspected (no permitted tool; no scraping), so there are no verified ratings, review counts, categories or positions. These firms surfaced in web search; details are their own claims, not endorsements or a ranking.

| Business                       | Stated location                                                                | Notes                                                                                    | Source                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| DreamsNex                      | Office 1007, Dominion Business Centre 1, Bahria Town Karachi (and a UK office) | Villas, interiors, Bahria documentation; own testimonials with videos                    | https://dreamsnex.com/                                                      |
| SA Construction (Solehria)     | Tariq Commercial, DHA Phase 7 Ext                                              | Build, renovation, interiors; advertises weekly photo/video updates for overseas clients | https://www.saconstructioncompany.com/                                      |
| Luxora Interior                | Ittehad Commercial, DHA Phase 6                                                | Interiors and construction (directory entry)                                             | https://www.tameer.ai/builders/luxora-interior1786014467857                 |
| Mughal Interior & Construction | Not found                                                                      | Build and renovation; names DHA Phase 6                                                  | https://mughalinteriorandconstruction.com/                                  |
| Elite Construction             | Not on the page read                                                           | Publishes Bahria Town construction content                                               | https://eliteconstruction.com.pk/house-construction-company-in-bahria-town/ |
| Iman Construction              | Midway A Commercial (search summary; page returned 404)                        | Unconfirmed                                                                              | https://imancc.com/services/interior-designer-in-karachi/                   |

Owner or staff should do this manual check once, from each office area, and record date and device: search "construction company", "interior designer", "home renovation", "property inspection", "real estate agency"; note the top five per query with category, rating, review count, photo recency and website. Results vary with the searcher's location.

## 7. Citations (in this order)

| Listing                                         | Status observed 2026-12-25                                                                                                                                                                        | Phone needed?         | Priority |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | -------- |
| Google Business Profile                         | See section 5                                                                                                                                                                                     | No (website accepted) | 1        |
| Bing Places (https://www.bing.com/forbusiness)  | Free; Pakistan support reported by third parties only; can import from Google                                                                                                                     | Unknown               | 2        |
| Apple Business (https://business.apple.com)     | Apple lists "Brand and Location Management" for Pakistan ([table](https://support.apple.com/guide/business/feature-availability-axmef1c47twq/web)); Maps place-card coverage not confirmed        | Unknown               | 2        |
| Facebook Page, Instagram, LinkedIn company page | Standard profiles; none found for the business                                                                                                                                                    | No (inferred)         | 2        |
| OpenStreetMap                                   | Free; factual point only, no promotion, no duplicates ([community](https://community.openstreetmap.org/t/is-there-any-way-to-add-my-business-on-openstreetmap/91695))                             | No                    | 3        |
| Zameen agency profile                           | Registration route described by [Zameen](https://www.zameen.com/blog/how-to-become-a-registered-property-agency-with-zameen-com.html), an old page; confirm terms and fees. Real estate line only | Likely                | 3        |
| Graana agency profile                           | Agency profiles exist; sign-up terms not found                                                                                                                                                    | Likely                | 3        |
| ListPak (https://www.listpak.com/)              | States listing is free; site active in 2026; lists contact number among details                                                                                                                   | Unconfirmed           | 3        |
| BizBranches (https://bizbranches.pk/add)        | Add form behind login; appears free                                                                                                                                                               | Unconfirmed           | 4        |
| BusinessList.pk (https://www.businesslist.pk/)  | Active construction category with "Get Listed"; price not stated; listings seen all show numbers                                                                                                  | Likely                | 4        |

If a directory forces a phone number, skip it unless the owner approves a number. Do not pay for listings, use bulk submission services, or list on low-quality directories. Keep a sheet: site, URL, date, account email, name and address as entered.

## 8. Reviews

Rules ([Maps policy](https://support.google.com/contributionpolicy/answer/7400114?hl=en), [review help](https://support.google.com/business/answer/3474122?hl=en)): no incentives of any kind; no selecting only happy customers or discouraging negative ones; no reviews by owners, staff or others with a conflict of interest; do not pressure people to review while on your premises; do not ask for specific wording or staff names.

- [ ] Get each profile's review link and QR code.
- [ ] Ask **every** client at the same milestone (handover, report delivered, tenancy closed, three months of management).
- [ ] Neutral message: "Thank you for working with us. If you have a moment, you can share your honest experience here: [link]."
- [ ] Ask the client to review the office that served them.
- [ ] Reply to all reviews within a few working days, calmly, without private details (address, costs, tenancy).
- [ ] Report only policy-breaking reviews.
- [ ] Do not copy Google reviews into the site's structured data, and publish testimonials only with written consent.

No target count or rating is set; there is no baseline.

## 9. Photography

Google: JPG or PNG, 10 KB to 5 MB, 720x720 recommended (250x250 minimum), real scenes without heavy filters; video up to 30 s, 75 MB, 720p+ ([help](https://support.google.com/business/answer/6103862?hl=en)).

- [ ] Each office: exterior from the street, entrance, sign, lift or floor directory (Bahria is 4th floor), reception, meeting space.
- [ ] Team at work, with consent.
- [ ] Projects: before, during and after from the same angle, with client permission; no faces, number plates, house numbers or documents.
- [ ] Never use stock, AI images or the site's illustrative 3D visuals on profiles.
- [ ] Add a few new real photos each month.

## 10. Local partnerships (inferred; no partner has been contacted or verified)

Architects and structural engineers; material, tile, kitchen and sanitary suppliers near both offices; property dealers who do not offer the same services; property lawyers and documentation consultants; corporate building administrators and residents' associations. See `backlink-strategy.md`.

## 11. Overseas Pakistanis (UAE, KSA, UK, US, Canada, Australia)

Both offices are in Karachi. Say so plainly: "Based in Karachi, serving owners who live abroad." No foreign addresses, numbers, profiles, country doorway pages or added service areas abroad.

| Need                     | Response                                                                                                                                                                                                                          | Basis                                               |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Cannot inspect in person | Dated photo and video condition reports                                                                                                                                                                                           | competitor offers similar updates (SA Construction) |
| Vacant or tenanted home  | Overseas Property Management (verified service)                                                                                                                                                                                   | observed: `services.ts`                             |
| Trust and money control  | Written scope, staged payments as agreed, expense summaries                                                                                                                                                                       | site copy; confirm payment practice                 |
| Signing from abroad      | Point to the official [NADRA online power of attorney](https://poa.nadra.gov.pk/) ([mission guidance](https://www.pakistanembassy.dk/consular-services/online-power-of-attorney/)); no legal advice                               | observed                                            |
| Finance                  | [Roshan Apna Ghar](https://www.sbp.org.pk/our-operations/roshan-digital-accounts/roshan-apna-ghar) covers buying, building and renovating (search summary; direct fetch refused). Recheck before citing; do not imply affiliation | observed                                            |

- [ ] One substantial guide for overseas owners (managing, renovating or building from abroad), linked from Property Management. Country pages only if there is real country-specific content.
- [ ] Publish a response-time and video-call commitment only if the owner will keep it; time differences to Karachi: Gulf 1 to 2 hours, UK 5, North America 9 to 13, Australia 3 to 6 (standard and daylight time vary).
- [ ] Forms: confirm they accept foreign numbers and ask country of residence.
- [ ] Channels: YouTube walkthroughs, Instagram and Facebook; genuine participation in diaspora groups and Pakistani professional or business associations abroad, within their rules.
- Note: overseas searchers see Maps results near them, so reach them through organic pages and social proof rather than the local profiles (inferred). Keep English; consider Urdu only if inquiries show demand.

## 12. Measure

Monthly: profile views, website clicks and direction requests per office; consultation and contact submissions with source; overseas inquiries by country; new reviews. Put UTM tags on profile website links (for example `?utm_source=google&utm_medium=organic&utm_campaign=gbp-dha`) and keep the page canonical clean.
