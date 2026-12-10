# Rebuild design orchestration

This is a Claude Code workflow, not a background service or automatic guarantee of design quality. Invoke `/design-orchestrator` in the main conversation. Read CLAUDE.md and AGENTS.md first. Existing engineering rules and the user's current scope remain authoritative.

## Stage flow

Audit → Art direction → Scene and motion specification → Hero vertical slice → Route rollout → Review and correction → Delivery

| Gate         | Owner / supporting skills                                                                        | Deliverable                                                                                 | Pass condition                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 0: Audit     | Main lead; nextjs-architecture, reference-to-code                                                | Current routes, dependency/tool inventory, scope and reference observations in status/brief | Existing behavior and actual tool limitations documented; no invented reference observations                         |
| 1: Direction | creative-director + ui-designer; creative-direction, design-system, asset-direction, content-seo | Brief, design system, asset manifest                                                        | One selected concept with rationale, page hierarchy, typography/material decisions and honest asset gaps             |
| 2: Contracts | threejs-engineer + motion-engineer; scene-art-direction, 3d-experience, gsap-animation           | Scene spec and motion storyboard                                                            | Camera/materials, progress interface, chapter states, responsive framing, cleanup and fallback specified             |
| 3: Hero      | frontend-engineer integrates scene + motion work                                                 | Signature hero on the existing home route                                                   | Real browser review at target sizes and intermediate scroll states; HTML CTA, reduced motion and WebGL fallback work |
| 4: Rollout   | frontend-engineer + ux-specialist                                                                | Authorized routes and shared components                                                     | Design system reused; existing route and inquiry contracts preserved; no state-driven replacement pages              |
| 5: Review    | visual-qa + performance-engineer; responsive-accessibility, release-review                       | Evidence and prioritized defects in QA report                                               | No unresolved critical/high defects; viewport, input, fallback and repository checks recorded                        |
| 6: Delivery  | Main lead                                                                                        | Final status and handoff                                                                    | Implemented vs verified vs blocked clearly separated; no unsupported visual/performance claims                       |

A missing tool or asset blocks the affected gate, not independent useful work. Record the limitation and continue safe tasks; do not call the overall design accepted. Iterate up to three focused visual correction passes, then report unresolved issues with evidence rather than loop indefinitely. Reopen a passed gate if a later change invalidates it.

## Delegation and file ownership

The main conversation is the orchestrator. Do not rely on a specialist to recursively spawn other specialists. Roles are optional execution aids, not mandatory calls on every edit. When subagents are unavailable, the lead performs the roles sequentially.

Before assigning work provide: objective, required input documents, observed constraints, exact writable files, forbidden shared files, interface contract, acceptance checks and return format. Record active assignments in `design/status.md`. Parallelize independent research/reviews or disjoint edits only. The lead owns CLAUDE.md, AGENTS.md, package.json, lockfile, global CSS, shared layout and integration unless explicitly reassigned. Shared-file requests return as proposed changes to the lead. One writer per file at a time.

Specialist return format:

- Decision and rationale; observed facts vs assumptions.
- Files changed and public interfaces affected.
- Checks executed with evidence paths and actual outcomes.
- Remaining defects, blockers and the next action.

The lead inspects and integrates each handoff before dependent work starts. Persist decisions, tasks and evidence after every gate so another session can resume without repeating completed work.

## Skill routing

| Need                            | Skills                                                              |
| ------------------------------- | ------------------------------------------------------------------- |
| Whole design workflow           | design-orchestrator                                                 |
| Reference study and concept     | reference-to-code, creative-direction                               |
| Tokens and layout               | design-system                                                       |
| Assets, model provenance        | asset-direction, scene-art-direction                                |
| Three.js scene                  | 3d-experience; webgl-shaders only for an approved purposeful shader |
| Timelines / scroll              | gsap-animation; cinematic-scroll only for an actual image sequence  |
| Next.js implementation          | nextjs-architecture                                                 |
| Conversion and public metadata  | content-seo                                                         |
| UI states and adaptive behavior | ux-interactions, responsive-accessibility                           |
| Review and completion           | visual-review, performance-review, release-review                   |

## Tooling

Use the installed pnpm version and dependency set. Use available browser automation; do not assume Playwright, DevTools, Context7 or image generation is connected. No MCP or plugin installation is needed to read these skills. If a tool is missing, record it and the needed capability rather than silently running the kit's user-scope setup script.

Claude project skills and agents follow the documented `.claude/skills` and `.claude/agents` conventions: [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents). Verify recognition in a fresh Claude Code session. These files have not been runtime-tested in Claude CLI during setup.
