# Motion storyboard

Status: proposed next-run behavior; not a claim about the current render. Match chapter transitions to actual DOM geometry after layout is measured. Prefer native scroll and existing GSAP.

| Region            | Trigger / progress     | Start → end                                            | Timing / ownership                                                           | Mobile / reduced motion                                                       |
| ----------------- | ---------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Initial HTML      | First load             | Content readable; optional small entrance              | 0.6–0.8s power2.out; GSAP context; never essential visibility gated on WebGL | Shorter or no entrance; reduced motion fully visible                          |
| Inspect           | Scene 0–0.33           | Exploded study → clearer inspection frame              | Scroll-scrubbed normalized progress; scene owns transforms                   | Reframed camera; static poster for reduced motion                             |
| Move              | Scene 0.33–0.66        | Structure assembles; camera relationship stays legible | Continuous progress, no duplicate CSS transform writers                      | Shorten sticky distance where needed; normal document flow for reduced motion |
| Live              | Scene 0.66–1           | Furnishings settle into final composition              | Progress-driven; hold final readable frame                                   | Final static composition; no mandatory camera travel                          |
| Service / package | Natural document entry | Optional restrained reveal                             | Opacity/transform only, about 0.4s; content visible on failure               | No excessive stagger; immediate for reduced motion                            |
| Links and buttons | Hover, focus, press    | Clear affordance                                       | CSS 120–180ms; visible focus independent of motion                           | Touch parity, no hover dependency                                             |

Validate progress 0, 0.25, 0.5, 0.75 and 1, fast reverse scroll, refresh at mid-page, resize, keyboard navigation, route-away/back and live reduced-motion change. Record actual ranges and timing after implementation. Do not introduce smooth-scroll hijacking, image sequences or shader work unless they serve the selected direction.
