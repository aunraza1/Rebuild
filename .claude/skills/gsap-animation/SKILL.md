---
name: gsap-animation
description: Implement coordinated GSAP timelines and scroll storytelling with installed dependencies.
---

# GSAP animation

Use installed GSAP with `gsap.context()` and effect cleanup; @gsap/react is not installed. Register ScrollTrigger in client code. Inspect the existing scroll-home lifecycle. Use gsap.matchMedia where appropriate and revert contexts, triggers and listeners on cleanup. Do not install a wrapper for one effect.

Specify start/end, scrub, pin and easing in design/motion-storyboard.md. One owner controls each property: motion sends progress, the scene owns its transforms, CSS owns simple UI states. Refresh after relevant layout changes, not every frame. Handle resize, asynchronous imports after unmount, repeated initialization and partial-failure cleanup.

Reduced motion preserves content without compulsory pinning or camera travel. Verify route-away/back, fast scroll, resize and preference changes; record actual evidence.
