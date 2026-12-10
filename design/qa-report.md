# Design QA evidence

Status: lab QA executed 2026-12-11 with headless Chrome (software WebGL). Real-device checks outstanding.

## Required browser evidence

| Check                   | Required evidence                                        | Current result                                                                                                                     |
| ----------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Desktop, tablet, mobile | 1440×900, 768×1024, 390×844 screenshots with route/state | Passed (headless Chrome, SwiftShader) — design/evidence                                                                            |
| 3D chapters             | Progress 0, .25, .5, .75, 1                              | Passed at 1440; 0/.5/1 at 390, 0/1 at 768                                                                                          |
| Responsive pressure     | 320px width, long text, 200% text zoom                   | 320px passed (no overflow); 200% zoom not run                                                                                      |
| Navigation / inquiry    | Routes, unknown service, contact links                   | All routes render; /services/nope returns 404; WhatsApp/tel hrefs from config (destinations not opened)                            |
| Keyboard / touch        | Focus order, visible focus                               | Focus styles implemented (brass outline); manual keyboard pass not run                                                             |
| Failure / motion        | Reduced motion, no JS, no WebGL, context loss            | Reduced motion and no-JS passed (photo fallback + full copy). Context-loss handler implemented, not simulated. Live toggle not run |
| Lifecycle               | Route-away/back, resize                                  | Not run                                                                                                                            |
| Browser health          | Console errors, failed requests                          | No errors on any route; one deprecation warning fixed (PCFSoftShadowMap)                                                           |
| Performance             | Frame trace, LCP/CLS                                     | Not measured                                                                                                                       |

Defects fixed during review: cropped camera framing; hard canvas edge; model hidden by fog on tall viewports; inner-intro text misaligned at 1440; chapter copy illegible over model on mobile/tablet.

Store captures under `design/evidence/` when generated, with meaningful route/viewport/state names. For each defect record severity, reproduction, expected/actual behavior, owner and retest evidence. No empty evidence directory is needed before captures exist.

## Repository checks

Run pnpm format:check, pnpm lint, pnpm typecheck and pnpm build for implementation. Record command, exit result and blockers. No automated test suite is currently configured. Documentation-only setup uses applicable format and structural checks; it does not validate the existing 3D experience.

## Acceptance rule

Critical/high defects block acceptance. Unavailable browser tools leave visual acceptance blocked; describe exact manual steps needed. Field targets LCP ≤2.5s, CLS ≤0.1 and INP ≤200ms are goals, not guaranteed by a local lab test. Do not report an accessibility score or FPS without a measurement.

## Repository check results (2026-12-11)

prettier --check src design: pass · pnpm lint: pass · pnpm typecheck: pass · pnpm build: pass (11 routes static; Turbopack logged a non-fatal internal GC panic message).
