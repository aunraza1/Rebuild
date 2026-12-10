# Asset register

Inventory observed during setup; no licensing audit or new asset acquisition performed.

| Asset                 | Current source/location                                      | Usage / provenance                                | Readiness and next action                                                      |
| --------------------- | ------------------------------------------------------------ | ------------------------------------------------- | ------------------------------------------------------------------------------ |
| Procedural house      | src/features/home/components/home-scene.ts                   | Original illustrative architectural study         | Exists; inspect rendered quality, framing and cleanup                          |
| Exterior photo        | Unsplash photo-1600596542815-ffad4c1539a9 in home components | Stock illustration, not client portfolio          | Verify source/license and production usage; review crop and fallback delivery  |
| Interior photo        | Unsplash photo-1600210492486-724fe5c67fb0 in home page       | Stock illustration                                | Verify source/license and responsive crops                                     |
| Fonts                 | next/font/google Geist and Geist Mono in root layout         | Build fetch from Google                           | Confirm license and build availability; no new font selected                   |
| Service imagery       | Inspect src/features/services and public                     | Existing assets not individually audited at setup | Inventory every used asset before rollout                                      |
| Logo / brand guide    | No supplied brand guide identified                           | Essential identity decisions may need owner input | Use verified existing identity; do not invent a certification or brand history |
| GLB / HDRI / textures | None supplied by reference kit                               | Optional only if required by direction            | Acquire licensed assets or keep honest procedural study                        |

For new assets record exact source, author/license evidence, local path, dimensions/bytes, intended crop, fallback and optimization status. A hosted URL alone is not proof of license. Missing optional assets should not block unrelated implementation.
