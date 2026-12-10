---
name: release-review
description: Assess completion evidence for a Rebuild design change and identify release blockers without deploying.
---

# Release review

Read scope, actual diff, `design/status.md` and `design/qa-report.md`. Confirm routes, truthful content, client boundaries, scene cleanup, fallbacks and shared-component consistency. Investigate unsupported pass claims.

Run applicable pnpm Prettier, lint, typecheck, build and existing tests. Record exact outcomes and environmental blockers. Visible changes require viewport/scroll screenshots, console/network review, navigation, keyboard and reduced-motion checks. Performance claims require device and measurement conditions. A build alone is not visual acceptance.

Return changed files, verified behavior and open defects. This skill does not authorize deployment, commit or push. Documentation-only setup requires structural/format validation rather than fabricated website QA.
