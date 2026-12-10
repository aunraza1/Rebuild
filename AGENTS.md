# AGENTS.md — Next.js Engineering Standards

## 1. Core engineering rules

- Act as a senior Next.js and TypeScript engineer. Prioritize maintainability, correctness, accessibility, security and performance.
- Inspect package.json, existing architecture, conventions and installed dependencies before implementation. Follow the installed Next.js version; do not assume APIs from newer versions.
- Reuse existing functionality before introducing new abstractions. Avoid duplicate code, overengineering, unnecessary dependencies and unrelated refactors.
- Preserve existing behavior, public contracts and visual consistency unless changes are explicitly requested.
- Do not invent API responses, credentials or completed functionality. Do not leave placeholder implementations in production flows.
- Use the App Router for new projects. In existing Pages Router projects, do not migrate without approval.

## 2. Project architecture

Prefer the following structure for new App Router projects; adapt to existing conventions rather than forcing a migration.

```text
src/
  app/                 # Routes, layouts, loading and error boundaries
    (public)/
    (auth)/
    (dashboard)/
    api/               # HTTP route handlers where required
  components/
    ui/                # Shared UI primitives
    layout/            # Header, sidebar, footer, navigation
    shared/            # Cross-feature composed components
  features/            # Domain-specific modules
    customers/
      components/
      hooks/
      schemas/
      services/
      types.ts
  hooks/               # Shared client hooks
  lib/                 # Infrastructure, clients and shared utilities
    server/            # Server-only integrations and data access
  providers/           # Client context providers
  types/               # Shared domain types
  config/              # Centralized application configuration
  styles/              # Global styles and design tokens
public/
```

- Keep route files focused on composition, data loading and route-level concerns.
- Co-locate feature-specific components and logic. Promote them to shared modules only when genuinely reusable.
- Maintain clear dependency boundaries. Avoid circular imports and importing server-only code into client modules.
- Use configured path aliases, such as `@/`, consistently.

## 3. Routing: prefer routes over screen-level conditional rendering

- Create dedicated routes for independently navigable pages, CRUD screens, settings sections and workflows that require deep links, browser history or distinct permissions.
- Do not implement entire pages using `activePage`, `selectedScreen`, `isEditing`, or similar state-driven switches when URL-based navigation is appropriate.
- Use nested layouts for shared navigation and persistent UI; route groups for organization; dynamic segments for resource identifiers; search parameters for shareable filters, sorting and pagination.
- Use `Link` for navigation and the appropriate Next.js navigation APIs for programmatic transitions.
- Use `loading.tsx`, `error.tsx`, `not-found.tsx` and `notFound()` where appropriate. Preserve correct HTTP and authorization semantics.
- Keep conditional rendering for local UI states: dialogs, dropdowns, loading indicators, empty states, validation messages, simple tabs and permission-dependent controls.
- Do not create unnecessary routes for transient UI interactions. Consider intercepted/parallel routes only when they solve a real navigation requirement.

Example:

```text
/customers
/customers/new
/customers/[id]
/customers/[id]/edit
/settings/profile
/settings/security
```

Create and edit pages should reuse a common form component rather than duplicate form logic.

## 4. Reusable components

- Search existing components before creating new ones.
- Build reusable buttons, inputs, selects, dialogs, tables, cards, pagination, form fields, empty states and layout primitives when needed.
- Separate UI presentation, domain logic, data access and mutations. Keep components focused on a coherent responsibility.
- Prefer composition, children and typed variants over excessive boolean props or giant configuration objects.
- Extract meaningful repeated UI and behavior; do not create abstractions for every HTML element or trivial one-off expression.
- Avoid deeply nested JSX, nested ternaries and large inline callbacks. Extract named helpers or components where readability improves.
- Use stable list keys, not array indices for mutable lists. Avoid unnecessary prop drilling; use context only for genuinely shared state.
- Reuse existing design-system components and styling conventions. Do not create competing implementations.

## 5. Server and Client Components

- Default to Server Components in the App Router. Add `'use client'` only where browser APIs, interactive state, effects or event handlers require it.
- Keep client boundaries as small as practical; do not convert entire pages or layouts to Client Components for a small interactive element.
- Fetch server-side data directly through server-only services or repositories rather than calling the application's own HTTP API unnecessarily.
- Pass serializable data across server/client boundaries. Never pass secrets or unrestricted database records to clients.
- Use Server Actions for suitable internal mutations and Route Handlers for external integrations, webhooks, public APIs or clients requiring HTTP endpoints.
- Authenticate, authorize and validate every protected Server Action and Route Handler independently.

## 6. TypeScript and code quality

- Use strict TypeScript and explicit types at public boundaries. Avoid `any`, unsafe casts, non-null assertions and suppression comments unless justified.
- Treat external input as unknown until validated. Use the project's schema validation library (e.g. Zod) where appropriate.
- Prefer descriptive names, early returns, small cohesive functions and immutable updates.
- Avoid magic values; centralize meaningful constants and configuration.
- Handle errors explicitly; do not silently swallow exceptions or log sensitive data.
- Use comments to explain non-obvious decisions and constraints, not obvious syntax.
- Remove unused imports, dead code, debug logs and abandoned implementations.

## 7. State management and data fetching

- Keep state local by default. Use URL state for navigable filters, search, sorting and pagination.
- Distinguish server state from client UI state. Use existing query/cache libraries when appropriate; do not introduce global state for routine form or server data.
- Avoid storing derived values in state or using effects for calculations that can happen during rendering.
- Use effects for synchronization with external systems; clean up subscriptions, timers and requests as necessary.
- Prevent request waterfalls; parallelize independent operations where appropriate.
- Define caching and revalidation intentionally according to the installed Next.js version and data sensitivity. Never cache private user or tenant data across authorization boundaries.
- Implement loading, error, empty and success states. Prevent duplicate submissions and handle race conditions.

## 8. Backend, API and database

- Keep route handlers thin: authenticate, authorize, validate, call domain services and return consistent responses.
- Separate business logic from database access and HTTP transport when complexity warrants it.
- Use correct HTTP methods and status codes. Return safe, structured errors without exposing internal stack traces.
- Validate inputs on the server, even if client-side validation exists.
- Use parameterized queries or the existing ORM. Avoid N+1 queries and unbounded list endpoints; use pagination and appropriate indexes.
- Use transactions for multi-step atomic operations and idempotency for retried sensitive operations such as payments and webhooks.
- Use versioned migrations. Never reset databases, delete production data or run destructive migrations without explicit approval.

## 9. Security and multi-tenancy

- Enforce authentication and resource-level authorization on the server; hiding UI is not authorization.
- Scope tenant-owned queries and mutations using verified tenant identity and membership, not an untrusted client-provided tenant ID.
- Apply least privilege and protect against IDOR, XSS, SQL injection, CSRF and SSRF where relevant.
- Keep secrets server-only. Never expose secrets through `NEXT_PUBLIC_` variables, client bundles, responses or logs.
- Validate environment variables and document required names in `.env.example` without real values.
- Use secure cookie settings and the existing authentication framework. Verify webhook signatures using the required raw request body where applicable.
- Validate uploads for size, type and access permissions. Sanitize untrusted HTML and validate redirect destinations.
- Apply rate limits to sensitive or abuse-prone endpoints where appropriate.

## 10. UI, UX and responsive design

- Follow existing design tokens, typography, spacing, colors, breakpoints and component variants.
- Use mobile-first responsive layouts and verify small, medium and large viewports.
- Avoid fixed dimensions that cause clipping, horizontal overflow or broken layouts. Handle long text, large datasets and missing content.
- Use semantic HTML, accessible labels, keyboard navigation, visible focus states, suitable contrast and accessible dialogs.
- Provide meaningful loading skeletons, empty states, inline validation and actionable error feedback.
- Use the existing styling system (Tailwind CSS, CSS Modules or other). Do not mix frameworks without a clear reason.
- Keep animations purposeful and performant; respect `prefers-reduced-motion`. Prefer transform and opacity animations. Clean up animation instances and scroll listeners.
- Do not add animation libraries unless the requirement justifies them or the project already uses them.

## 11. Forms

- Reuse form fields, schemas and shared create/edit form components where appropriate.
- Follow the existing form library; do not introduce another for the same purpose.
- Support accessible labels, field-level errors, pending states and duplicate-submit prevention.
- Preserve user input when submission fails. Validate again on the server and handle server-side errors.
- Warn about unsaved changes where the workflow warrants it.

## 12. Performance and SEO

- Use `next/image` for suitable images and configure remote image sources narrowly. Supply dimensions or aspect ratios and responsive sizes to avoid layout shifts.
- Use `next/font` where appropriate. Avoid unnecessary third-party scripts and oversized client bundles.
- Lazy-load heavy interactive modules when useful; do not indiscriminately lazy-load critical above-the-fold content.
- Prefer server rendering and streaming where appropriate. Avoid premature memoization; optimize measured bottlenecks.
- Use Next.js Metadata APIs for page titles, descriptions, canonical URLs and social metadata on public pages.
- Maintain sitemap, robots directives, semantic headings and structured data where relevant. Do not index private pages.
- Verify Core Web Vitals and accessibility on important public pages when tooling is available.

## 13. Formatting, linting and naming

- Prettier is mandatory for formatting. Respect the repository's existing configuration and ignore rules.
- If missing, introduce a project-level Prettier configuration and scripts using the existing package manager. Suggested defaults for new projects: 2-space indentation, single quotes, semicolons, trailing commas and print width 100.
- Use ESLint with the Next.js-compatible configuration for the installed version. Do not disable lint rules to hide errors.
- Use PascalCase for React component identifiers and types, camelCase for functions and variables, and `use` prefixes for hooks. Follow existing file naming conventions; prefer kebab-case for new non-route files when no convention exists.
- Use Next.js reserved route filenames exactly as required.
- Format all changed files with the repository's Prettier command or local Prettier executable. Avoid formatting unrelated files unless requested.
- Use the existing lockfile and package manager. Do not mix npm, pnpm, Yarn or Bun.

Recommended scripts for a new npm project (adapt to installed tooling):

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "build": "next build"
  }
}
```

## 14. Testing and verification

- Add or update tests for changed behavior, particularly permissions, validation, business rules and critical user journeys.
- Follow the existing test stack. Use unit tests for pure logic, integration tests for services and API behavior, and end-to-end tests for critical workflows where available.
- Verify success and failure paths, loading states, empty states, navigation, responsiveness and authorization boundaries.
- Before completing work, run applicable formatting, lint, typecheck, tests and production build commands using the project's package manager.
- Inspect the actual UI in a browser when available for visual changes. Check console errors and failed network requests.
- Do not claim a check passed unless it was executed successfully. Report missing dependencies, environment variables, pre-existing failures and checks that could not run.

## 15. Git and change management

- Inspect git status and preserve unrelated user changes. Never revert or overwrite work you did not create.
- Keep diffs focused. Avoid dependency upgrades, architectural migrations and broad refactors without a requirement.
- Do not commit, push, deploy, modify production configuration or execute destructive operations without authorization.
- Update relevant documentation and environment examples when behavior or setup changes.

## 16. Agent execution workflow

1. Inspect the relevant files, routes, components, dependencies and existing conventions.
2. Identify reusable components, appropriate route boundaries, affected contracts and security requirements.
3. For substantial changes, outline a short implementation plan. Ask only when missing information materially affects correctness or safety.
4. Implement the complete requested functionality using existing patterns and the smallest coherent change set.
5. Format changed files with Prettier and run applicable verification commands.
6. Review the diff for duplication, regressions, unnecessary client components, security issues and unfinished code.
7. Summarize implemented changes, new routes, reusable components, verification results, assumptions and remaining blockers.

## Definition of done

- [ ] Requested behavior is implemented without unnecessary duplication.
- [ ] Independently navigable screens use appropriate routes instead of state-driven page switching.
- [ ] Components, services and types have clear responsibilities.
- [ ] Server/client boundaries, authorization and validation are correct.
- [ ] Loading, error, empty and success states are handled where applicable.
- [ ] Responsive layout and accessibility are considered.
- [ ] Changed code is formatted with Prettier.
- [ ] Applicable lint, typecheck, tests and build have been run, or blockers explicitly reported.
- [ ] No unrelated changes, exposed secrets or unfinished placeholders remain.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
