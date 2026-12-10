# Design system decisions

Status: implementation input, not an implemented token inventory.

Start from `src/app/globals.css` and existing shared header/footer, service grid and page introduction. Inspect real CSS values before changing anything. Recommended palette family: warm off-white/stone surfaces, dark green text/sections, timber and restrained warm metallic accents. Validate actual color pairs for contrast before assigning token values.

Define semantic color tokens, fluid heading/body scale, line lengths, shared gutters/content width, section spacing, image ratios and button/link variants during gate 1. Keep equal content edges and clear editorial hierarchy. Use whitespace deliberately; do not force fixed viewport heights where content would clip. Reuse Geist initially unless a coherent typography decision justifies change.

Record final token names, values, CSS locations and component consumers here during implementation. Components require keyboard focus, touch parity and text wrapping; no competing button systems or separate mobile-only content copies.

## Implemented tokens (src/app/globals.css :root)

paper #f4efe6, stone #e9e1d2, ink #17241f, muted #56625b, line #d6ccb9, forest #10201c, forest-2 #1a2e28, on-dark #efe8da, on-dark-muted #b4bcb2, timber #8a5a36, brass #c9a46a, brass-strong #ddb97c. Display: Instrument Serif (--font-serif); body: Geist. Gutter clamp(20px,5vw,72px), content 1320px, section-y clamp(72px,10vw,140px). Buttons: .button (ink) and .button--brass; links: .text-link, .story-link. Contrast pairs chosen: ink/paper, muted/paper, on-dark/forest, forest/brass (button text) — not instrument-measured.
