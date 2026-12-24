# Analytics setup plan

Plan only, 2026-12-25. No accounts, IDs or code exist (repo search found no GA4, GTM, Clarity or `dataLayer` code). No account actions have been taken.

## Tools

| Tool                         | Purpose                    | Owner supplies                                      | Needs code              |
| ---------------------------- | -------------------------- | --------------------------------------------------- | ----------------------- |
| Google Search Console        | Queries, indexing, sitemap | Domain property (DNS TXT record)                    | No, if DNS verification |
| Bing Webmaster Tools         | Bing indexing              | Account; can import from Search Console             | No                      |
| Google Tag Manager           | Single tag loader          | Container ID                                        | Yes                     |
| GA4                          | Visits and lead events     | Property and measurement ID (configured inside GTM) | Only the events         |
| Microsoft Clarity (optional) | Recordings, heatmaps       | Project ID; add through GTM                         | No extra                |

All accounts are owned by the owner's business account, with developers added as users.

## Privacy rules

- **Never send** name, phone, email, address, property location, preferred date, message, free text, photo names, lead or listing IDs, or anything typed into a field.
- No phone tracking or call conversions: no number is displayed.
- Send `page_path` and an allow-list of parameters (`utm_*`, `space`, `purpose`, `type`). Strip all other query values.
- The public and admin forms now have `method="post"` (implemented 2026-12-25, not deployed), so a submit before hydration does not put entered values in the URL. Such a submit reloads the page and saves nothing.
- Load tags only in the public `(site)` layout. Never on `/admin`.
- Clarity: strict masking; confirm form fields are masked in a test recording.
- Turn off Google Signals and ad personalisation unless the owner wants advertising. Set GA4 data retention deliberately.
- Disable GA4 Enhanced Measurement "form interactions" to avoid automatic form capture.
- Overseas visitors (UK, EU): a consent banner with consent mode default denied, and a privacy page. Neither exists. Owner decision; check current Google and Microsoft requirements and get legal advice where needed.

## Events

| Event               | Trigger                                   | Parameters                                                                                       | Key event |
| ------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------ | --------- |
| `generate_lead`     | API returns `{ ok: true }`                | `form_id` (`inquiry`, `consultation`, `listing`), `service` (fixed slug or `other`), `page_path` | Yes       |
| `form_error`        | API returns an error                      | `form_id`, `error_type` (`validation`, `server`)                                                 | No        |
| `form_start`        | First focus in a form, once per page view | `form_id`                                                                                        | No        |
| `cta_click`         | Primary CTA                               | `cta_id`, `page_path`                                                                            | No        |
| `office_map_click`  | Office map link                           | `office` (`bahria`, `dha`), `page_path`                                                          | Yes       |
| `report_tab_select` | Sample report tab                         | `tab_id`                                                                                         | No        |

Page views come from GA4 history tracking; check App Router navigation produces exactly one per route. Do not send `generate_lead` on button click.

## Code needed (not written)

| File                                                       | Change                                                                              |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `.env.example`                                             | `NEXT_PUBLIC_GTM_ID=` (a public identifier, not a secret); tags stay off when empty |
| `src/components/shared/analytics.tsx` (new)                | Loads GTM with `next/script` and sets consent defaults                              |
| `src/app/(site)/layout.tsx`                                | Render it                                                                           |
| `src/lib/analytics.ts` (new)                               | Typed `trackEvent` pushing allow-listed parameters to `dataLayer`                   |
| `inquiry-form.tsx`, `listing-form.tsx`, `use-json-form.ts` | Success and error events                                                            |
| CTA, office link and report tab components                 | `data-` attributes read by GTM, or `trackEvent` calls                               |
| `next.config.ts`                                           | Only if a content security policy is later added                                    |

Requires the owner's IDs. No new dependency is planned; adding one (for example `@next/third-parties`) needs approval. Read `node_modules/next/dist/docs/app/guides/analytics.md`, `scripts.md` and `third-party-libraries.md` before implementing.

## Verification

GTM preview and GA4 DebugView on a preview deployment with test submissions clearly marked and later removed in the admin portal. Inspect every request payload for personal data. Confirm no tags load on `/admin` or when the ID is empty.

## Reporting (monthly)

Search Console: impressions, clicks, queries by page, coverage. GA4: leads by page, source and country. Admin portal: lead quality and source path (the source of truth). Profiles: website clicks and direction requests, with UTM tags as in `local-seo-checklist.md`.
