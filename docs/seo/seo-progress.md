# SEO progress

Started 2026-12-25. Production: https://www.rebuildgroup.net

| Workstream                       | State               | Output                                                                    |
| -------------------------------- | ------------------- | ------------------------------------------------------------------------- |
| Agents and skills                | Done                | .claude/agents/seo-*.md, .claude/skills                                   |
| Keyword research                 | Done                | keyword-intelligence.csv and notes                                        |
| Competitor analysis              | Done                | competitor-analysis.md and related                                        |
| Technical audit (read-only)      | Done                | seo-audit.md                                                              |
| Local and overseas strategy      | Done                | local-seo-checklist.md, backlink-strategy.md                              |
| Mapping and strategy             | Done                | seo-strategy.md, keyword-to-page-mapping.md, roadmap, calendar, analytics |
| Technical implementation         | Done                | technical-seo-report.md                                                   |
| Content and form changes         | Done                | implementation-report.md                                                  |
| Production polish                | Done                | docs/audits/production-polish-report.md                                   |
| Independent review               | Done                | quality-review.md                                                         |
| Review fixes and final report    | Done (not deployed) | implementation-report.md, owner-action-checklist.md                       |
| Owner decisions and accounts     | Waiting on owner    | owner-action-checklist.md                                                 |
| Deployment and field measurement | Not started         |                                                                           |

## Update 2026-12-25: sample listings and projects removed (owner approved)

- Removed the 5 sample listings, 5 sample projects, both `[slug]` detail routes, their data modules and unused styles. Old sample URLs now return 404.
- `/properties` shows approved owner listings or the empty state. Its filters now use the owner-listing options (sale/rent; plot, villa, apartment, commercial).
- Verified locally: lint, typecheck, build, Prettier on src and scripts, `validate:seo`. Not verified: `/properties` with a real database, and no browser check.
- Earlier mentions of sample entries in these documents describe the state before this change.
