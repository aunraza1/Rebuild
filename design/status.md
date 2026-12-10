# Orchestration status

## Current scope

Premium architectural 3D redesign of all existing routes (2026-12-11 run): `/`, `/services`, six service details, `/move-in-package`, `/contact`, not-found. Route contracts, contact config and verified copy preserved.

## Gates

| Gate        | State            | Evidence                                                                                                               |
| ----------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 0 Audit     | Passed           | Next 16.5.1, vanilla Three 0.187 + GSAP 3.15; no browser MCP tools; headless Chrome via DevTools protocol used instead |
| 1 Direction | Passed           | "Architectural chapters" selected; tokens in design-system.md                                                          |
| 2 Contracts | Passed           | scene-spec.md / motion-storyboard.md updated to the implemented ranges                                                 |
| 3 Hero      | Passed (lab)     | design/evidence/home\_\* at 1440, 768, 390; progress 0/.25/.5/.75/1; reduced motion; no-JS                             |
| 4 Rollout   | Passed (lab)     | design/evidence for services, detail (1440, 320), package, contact (390), 404                                          |
| 5 Review    | Partially passed | See qa-report.md; lifecycle, real-device performance, live preference toggle and context-loss simulation not run       |
| 6 Delivery  | Done             | Summary delivered; uncommitted changes in working tree                                                                 |

## Decision log

- Removed the duplicate second hero on `/`; its promise, copy and WhatsApp CTA moved into the 3D story intro (single h1).
- Added Instrument Serif (next/font) as display face; body now actually uses Geist (previously fell back to Arial).
- Services shown as an editorial numbered index rather than a card grid (shared by `/` and `/services`).
- Inner-page intros use a dark forest band with a faint blueprint grid; dark header on `/` via `body:has(.home-story)`.
- Scene rebuilt procedurally (no external assets): two-storey study, three assembly phases, three-key camera path, warm interior glow in "Live".
- Used the user's already-running dev server on :3000 (did not stop it).

## Next action

Manual checks on a real phone and a low-end laptop: scroll smoothness, route-away/back, live reduced-motion toggle. Optionally replace the Unsplash stock photos with verified client photography, then commit.
