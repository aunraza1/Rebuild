# Using the Rebuild creative workflow

Open this repository in Claude Code and start a fresh session after adding these files. Project skills live in `.claude/skills`; eight bounded specialists live in `.claude/agents`. CLAUDE.md imports the existing engineering standards. No MCP servers, global settings or runtime dependencies were installed.

Paste:

> /design-orchestrator Redesign Rebuild Design & Realty into a premium architectural 3D website. Read CLAUDE.md, AGENTS.md and design/status.md. Use the Architectural chapters direction as the starting point. Inspect the existing Three.js/GSAP implementation, establish tokens and a motion storyboard, then implement and browser-review the hero before extending the system across existing routes. Preserve business facts, working inquiry links and server-first routing. Coordinate bounded specialists, persist gate evidence, verify mobile/reduced-motion/WebGL failure behavior, and complete applicable checks. Do not stop at a successful build. References: [add actual URLs or screenshots if available].

The final references clause is optional; remove it when no references are supplied. The kit itself is workflow input, not a visual target.

Read orchestration.md for stage ownership and handoff rules. status.md is the resumable execution record; qa-report.md stores observed evidence. The brief, scene spec, storyboard, system and asset register are proposed implementation inputs, clearly marked as unverified.

Use `/design-orchestrator` for full design work, or a relevant specialist skill for a small change. Inspect `/agents` in Claude Code to check specialist discovery. No Claude CLI runtime test was possible during setup because the executable was unavailable. If browser automation is missing, connect a trusted tool through your normal Claude setup or perform the documented checks manually; never treat missing browser access as a visual pass.

Reference kit: `/Users/integrationxperts/Downloads/creative-web-kit`. Its 11 skills and eight agents were copied and adapted; six project-specific skills were added. The GSAP skill was corrected to use installed vanilla GSAP rather than assume @gsap/react. The original install.sh and setup-mcp.sh were inspected but not executed or installed. No extra Codex skill mirror is required for Claude Code.
