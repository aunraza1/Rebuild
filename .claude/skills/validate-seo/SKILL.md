---
name: validate-seo
description: Pre-deployment SEO quality gate.
---

# validate-seo

1. Build and start the app locally, then run `node scripts/validate-seo.mjs http://localhost:3000` (if present).
2. It must pass: titles and descriptions present and unique, one H1, correct canonicals, sitemap matches indexable routes, no accidental noindex, internal links resolve, images have alt, JSON-LD parses, no orphan pages.
3. Stop the server you started. Report failures; do not weaken checks.
