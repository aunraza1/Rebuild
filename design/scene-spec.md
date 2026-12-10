# Architectural scene specification

Status: proposed contract; inspect the actual code before implementation.

## Existing integration

`src/features/home/components/home-scene.ts` exports createHomeScene(canvas), using vanilla Three.js. `scroll-home.tsx` loads it with GSAP and ScrollTrigger and provides HTML chapters and photographic fallback. Preserve or deliberately refine this split rather than replacing it with a new rendering framework.

## Visual target

One original illustrative house, legible silhouette, warm stone/timber, restrained green glazing and soft directional light. Reserve clear space for HTML copy. Review the existing open-front model as an architectural study; do not describe it as a real listing, photoreal asset or completed client project.

## Scene contract

- Factory accepts a canvas; returns resize(width, height), render(progress) and dispose(). Confirm actual signatures before edits.
- Progress is finite and normalized to 0–1; scene clamps invalid/out-of-range input defensively.
- Motion owns scroll mapping. Scene owns camera, model transforms and drawing. React owns mounting/lifecycle and HTML. Avoid multiple writers to transforms.
- resize updates renderer and camera; ignore zero-size containers. Render on demand for scroll and resize; avoid an idle RAF loop.
- dispose releases geometries, materials, textures, renderer and owned listeners. Partial setup failure must also release allocated resources.
- Guard late imports after unmount and preference changes; prevent double initialization and leaked triggers on route-away/back.

## Frames

0: inspection/exploded structure with deliberate focus. 0.5: assembly/move phase with smooth legible camera relationship. 1: settled furnished home. Check 0.25 and 0.75 for collisions, occluded copy and abrupt transitions. Final exact positions belong in the implementation storyboard.

## Adaptive and failure behavior

Reframe for tall mobile screens rather than just scaling desktop. Keep touch scrolling native. Start with current DPR cap of 1.5, profile before increasing. Prefer fewer lights/shadows and compressed assets over unnecessary postprocessing. No hard FPS claim without measurement.

Retain an optimized poster and visible HTML before initialization, on load failure and on context loss. With reduced motion use a static composition/poster and readable non-pinned chapters. Test live preference changes and returning to the route.

## Initial budgets to validate

Proposed project budgets, not measured results: additional critical-path 3D transfer ≤ 1.5 MB compressed; mobile scene assets ≤ 3 MB; no GPU work while idle/offscreen; inspect representative mobile frame pacing. Revise budgets with recorded measurements if the visual target requires it. Profile before adding compressed-model decoders or large environment maps.

## Implemented (2026-12-11)

Phases: structure 0.04–0.40, upper/landscape 0.30–0.70, furnishings 0.62–0.95; interior glow 0.70–1. Camera keys at 0 / 0.5 / 1 with eased interpolation; framing and fog scale with aspect for tall screens. PCF shadows, single 1024 shadow map, DPR ≤1.5, render on scroll/resize only, context-loss falls back to photo.
