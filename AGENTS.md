# Repository Guidelines

## Project overview

Yeluzi Store is a Next.js 16 App Router storefront built with React 19 and strict TypeScript. It is currently an interactive frontend prototype: there is no API layer, database, authentication, persistence, or environment configuration. Keep changes focused on the product experience described in `docs/superpowers/specs/`.

The current page is intentionally small. Do not introduce a state library, CSS framework, backend, or new architectural layer unless the task requires it and the user approves the new pattern.

## Project structure

- `app/layout.tsx` defines document metadata, viewport settings, global CSS, and the local SF Pro Rounded font.
- `app/page.tsx` is the route entry point. It should compose the page, not own product behavior.
- `app/globals.css` contains design tokens, layout, responsive rules, focus styles, and motion preferences.
- `components/hero.tsx` composes the storefront header and the three product columns.
- `components/product/` contains product-specific compositions such as the story, visual, card, and featured-product panel.
- `components/store/` contains storefront chrome such as primary navigation and utility actions.
- `components/ui/` contains reusable controls. Product and store compositions must reuse these primitives instead of duplicating button, accordion, avatar, color-picker, or icon behavior.
- `public/assets/` contains brand marks, product photography, profile imagery, and local fonts.
- `test/` contains top-level Node test files.
- `docs/superpowers/specs/` records approved product and design decisions.

Use the `@/` alias for imports from the repository root. Do not add deep relative imports when an aliased import is available.

## Architecture and component boundaries

Server components are the default. Add `"use client"` only to modules that use React state, effects, refs, event handlers, or browser APIs. Keep state with the nearest owner:

- `components/hero.tsx` owns cross-column product state such as the selected color.
- A product component owns state used only by that product view, such as the saved-product toggle.
- Reusable interaction state belongs in the matching UI primitive, such as `accordion.tsx` or `animated_cart_button.tsx`.

Exported components use lowercase `__snake_case` names. Because lowercase JSX tags are treated as native HTML elements, invoke imported components through the `createElement as create_element` alias. Use ordinary JSX only for native elements.

Extend shared primitives before copying their markup into a feature component. If a change affects several product compositions, update the primitive and its source-level contract test together.

## Build, test, and development commands

Use npm consistently because `package-lock.json` is the committed lockfile.

- `npm ci`: install the exact locked dependency graph.
- `npm run dev`: start the local Next.js development server.
- `npm run typecheck`: run strict TypeScript checks without emitting files.
- `npm test`: run every top-level `test/*.test.mjs` file with Node's test runner.
- `node --test test/hero_copy.test.mjs`: run one test file while iterating.
- `npm run build`: create and validate the production build.
- `npm start`: serve an existing production build.

There is no lint or formatter command. Do not claim that linting passed, and do not run a repository-wide formatter. Before handoff, run `npm test`, `npm run typecheck`, and `npm run build`.

## Coding style and naming

- Use two-space indentation and double quotes.
- Use `snake_case` for new filenames, functions, variables, type aliases, properties, and CSS classes.
- Prefix module-level constants with `__`, for example `__color_options`. Do not use SCREAMING_CASE except for real environment variable names.
- Keep named functions lowercase. `test/code_style.test.mjs` enforces this across `app/` and `components/`.
- Align `=` and `:` inside the same import, declaration, or object block when neighboring code uses that layout.
- Leave a blank line after a function's opening brace and before its closing brace.
- Add JSDoc to every exported function with `@description`, applicable `@param` tags, and `@returns`.
- Keep comments short. Aside from required JSDoc, comments should state a non-obvious constraint rather than narrate the next line.
- Ask before introducing a code pattern that is not already present.

Everything written to the repository must be English: identifiers, comments, JSDoc, UI strings, accessibility labels, metadata, errors, tests, fixtures, documentation, branch names, and commit messages. Existing non-English text is legacy debt. Fix it when its file is already in scope, but do not start an unrelated mass rewrite.

## UI, accessibility, and asset rules

Preserve semantic landmarks and sequential headings. Every interactive control needs an accessible name and visible keyboard focus. Toggles use `aria-pressed`; accordions use `aria-expanded` and `aria-controls`. Product images need descriptive alt text, while decorative marks use empty alt text. Do not communicate selection through color alone.

Touch targets should be at least 44 by 44 pixels. Verify keyboard operation, focus visibility, text contrast, and absence of horizontal overflow. Review responsive work at desktop, around the `1180px` and `820px` breakpoints, and at a `375px` mobile width.

Keep design tokens in `:root` and reuse them instead of scattering literal colors. The hero uses a flat background; `test/code_style.test.mjs` rejects gradients and protects the `100dvh` shell contract. Preserve `prefers-reduced-motion` handling. Favor transform and opacity for motion, and avoid scroll listeners or animations that repeatedly trigger layout.

Use `next/image` for raster assets. Supply accurate dimensions or a positioned `fill` container and a realistic `sizes` value. Product photography should be WebP or AVIF. Load local fonts through `next/font/local`; do not add remote font requests. Add Solar icons to the typed map in `components/ui/solar_icon.tsx` and render them through `__solar_icon`; do not import icons directly in feature components.

## Testing guidelines

Tests use `node:test` and `node:assert/strict`. Keep test files directly under `test/` because the package script does not discover nested directories. Name files `*.test.mjs`, write test descriptions in English, and assert observable behavior or a deliberate source contract.

The current suite protects:

- lowercase named functions;
- a flat, full-viewport hero shell;
- use of shared UI primitives by product compositions;
- approved hero copy.

Add a regression test when changing one of these contracts or fixing a bug. These tests inspect source files; they are not browser or DOM tests. Responsive layout, animation, keyboard behavior, and screen-reader semantics still require manual review. No coverage threshold is configured, so prefer specific assertions over coverage-only tests.

## Agent workflow and delegation

Use subagents when the user explicitly prioritizes speed or when a heavy task has independent workstreams. A task is heavy when it spans several modules, requires broad repository research, or can separate implementation, testing, visual review, and documentation without blocking between them. Use the smallest useful team and start agents only after each scope is clear.

Do not spawn subagents for a quick single-file edit, strictly sequential work, or work where every agent would modify the same files. Parallelism should reduce elapsed time, not create merge cleanup.

Give each subagent a bounded deliverable, explicit file ownership, and required checks. Split work by independent concerns, for example:

- repository research and impact analysis;
- isolated component or directory implementation;
- regression tests and edge-case review;
- read-only accessibility, security, or documentation audit.

Never assign the same writable file to multiple agents. The lead agent owns shared files and cross-cutting contracts. Subagents must report findings, changed files, commands run, failures, and unresolved risks. The lead agent reviews every diff, integrates results, resolves conflicts, and runs the full verification suite. Treat delegated work as unverified until the lead agent inspects it.

## Change safety and repository hygiene

Assume the worktree may contain user changes. Inspect `git status` before editing, preserve unrelated work, and avoid mass renames or broad cleanup outside the request. Do not delete or replace assets, specs, or configuration unless the user clearly asks for it. Ask before any destructive or ambiguous operation.

Do not edit generated `next-env.d.ts`. Never commit `.next/`, `dist/`, `node_modules/`, or `*.tsbuildinfo`. When dependencies change, update and commit `package-lock.json` with `package.json`. Do not add secrets to the repository; if configuration is introduced later, document the variable and provide a safe example without real credentials.

## Commit and pull request guidelines

The history is shallow, with one observed imperative, sentence-case subject: `Add Yeluzi hero design specification`. Follow that style without treating it as a broad historical convention. Keep commits focused and explain why a change exists, not only which files changed.

Pull requests should include:

- a concise description of user-visible and architectural changes;
- the related issue or design spec when one exists;
- the exact verification commands run and their results;
- desktop and mobile screenshots for visual changes;
- keyboard, focus, and reduced-motion notes for interaction changes;
- known limitations or follow-up work.

Before completion, inspect the final diff for unrelated edits, confirm all new repository content is English, and report any check that could not be run.
