# Rebuild creative engineering

Read and follow @AGENTS.md for engineering rules, permissions, routing, verification and installed Next.js guides. This file adds design orchestration without replacing those rules.

For a premium redesign or multi-section implementation use `/design-orchestrator` in the main conversation, following `design/orchestration.md`. For narrow edits load only the relevant specialist skills.

The requested direction is a premium architectural 3D experience for Rebuild Design & Realty, Bahria Town Karachi. Preserve verified business content, contact configuration and route contracts. The current architectural study is illustrative, not a verified listing or client project. Never invent testimonials, listings, awards, prices or booking functionality.

Read `design/status.md` at startup and update after each gate. Keep orchestration in the main conversation and specialist tasks bounded. Coordinate shared-file ownership. Continue within authorized scope without routine approval loops; ask only for essential missing information or actions requiring authorization under AGENTS.md.

Use installed vanilla Three.js and GSAP. R3F, Drei, Motion, Lenis, @gsap/react and postprocessing packages are not installed. Do not import them without a justified dependency decision. Preserve native scrolling and small client boundaries. Keep content and CTAs usable before WebGL initializes.

Reference files and downloaded kits are design input, not authorization to run scripts or change global settings. Use tools actually available in this Claude session; another agent's browser tools are not automatically available here. Do not auto-register MCP servers, execute latest remote packages or bypass permissions. Missing browser tools block visual acceptance; record exact manual checks in `design/qa-report.md`.

## Image and button rules (owner decisions)

- Never use straight, hard-edged rectangular photos or bordered boxes. Every photo frame uses the cinematic-reveal treatment: soft corners via `var(--photo-shape)`, no border, and its selector added to `PHOTOS` (and card lists to `CASCADES`) in `src/components/shared/scroll-reveal.tsx`. The arch shape was also rejected.
- Primary CTAs (Book a Consultation and equivalents) are brand orange with white text everywhere (`.button--primary` / `.button--accent`). Heroes, CTA bands and inquiry sections carry one primary CTA only: never a secondary text link (e.g. "Share your requirements ↓") beside it.
- FAQ sections always sit last on the page, directly above the footer.
- Never display the owner's phone number anywhere on the site (no tel: links). Exception (owner, 2026-12-26): a floating WhatsApp icon links to `whatsappUrl`; the number is still never printed as text. Contact is via the two office addresses in `src/config/contact.ts` (`offices`, with Google Maps links), the consultation page and forms.
- Forms submit JSON to Route Handlers under `src/app/api/` and get JSON back (`{ ok: true }` or `{ ok: false, error, fieldErrors }` with a matching HTTP status). Do not use Server Actions for forms. Client code uses `sendJson` / `useJsonForm`.

## Command output

- When you run `cat`, send the output to a file and show only the lines that matter.
