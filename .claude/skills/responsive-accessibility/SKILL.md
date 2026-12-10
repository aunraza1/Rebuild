---
name: responsive-accessibility
description: Implement and review responsive, keyboard, touch and reduced-motion behavior including 3D fallbacks.
---

# Responsive accessibility

Classify failures as shell, component sizing, media crop, navigation pressure or pinned-scene height; fix the relevant boundary rather than adding arbitrary breakpoints.

Inspect 390×844, 768×1024 and 1440×900, plus 320px width and 200% text zoom where useful. Test keyboard order, focus visibility, skip navigation, semantics, accessible names, contrast, touch controls and horizontal overflow. Exercise real navigation and any menus.

Enable reduced motion before load and toggle it during a session: essential content stays readable and unnecessary scrubbing/pinning ceases. Test unavailable WebGL, failed assets and context loss; retain poster, navigation and CTA. Content must remain usable without JavaScript. Treat the canvas as decorative unless an accessible interaction model is explicitly designed.

Record viewport, state and actual evidence in `design/qa-report.md`. Automated scans supplement manual keyboard and screen-reader review; mark untested states honestly.
