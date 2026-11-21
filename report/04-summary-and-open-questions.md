# 04 — Summary and Open Questions

**Read this first.** This is the human summary of the read-only discovery pass. Detail is in `01-discovery-overview.md`, `02-frontend.md`, and `03-cross-project-architecture.md`.

## What you have built, in plain language

You built a Next.js frontend called Ubuntu Library. Its main job is to let a student browse high-school textbooks by subject and class level, then read individual chapters in a PDF viewer.

The catalog currently covers 15 subjects and 636 chapters. Most subjects have SSS 1, SSS 2, and SSS 3; Civic Education and Further Mathematics have a single flat list. The frontend does not store books or catalog data in a database. Instead, each subject/level has a small TypeScript file that generates chapter titles and remote PDF URLs. Those PDFs are hosted outside this repo at `high-school-books.vercel.app`.

Visually, the app is a polished responsive React UI: landing page, subject grid, level grid, book cards, breadcrumbs, dark-mode-friendly Tailwind styling, Framer Motion animations, Lucide icons, and a shared PDF reader screen.

The homepage also promises Philosophy, Politics, African Novels, and Languages sections, but those routes are not implemented in this workspace. The README is still the default Next.js template.

## How I will work with this code

### Conventions to follow

- Keep the Next.js App Router structure under `frontend/app`.
- Use TypeScript with `strict` mode and the `@/*` alias.
- Keep page/component files default-exported; keep catalog constants as named exports.
- Preserve the current naming pattern: lowercase kebab-case folders, PascalCase symbols such as `EconomicsSSS1chapters` and `EconomicsSSS1basePath`.
- Use Tailwind utility classes in JSX rather than new CSS files; keep the existing zinc/blue light/dark visual language.
- Use `lucide-react` for icons and `framer-motion` for transitions; do not introduce a new animation/icon library without asking.
- Use `"use client"` only where browser hooks/components require it. Prefer server components for simple wrappers.
- Keep `BookList`, `Breadcrumb`, and `ReaderClient` as the shared UI paths. Prefer fixing those over editing 41 near-identical copies, unless the change must be route-specific.
- Avoid adding comments unless explicitly requested; existing stale copied comments should not be treated as authoritative.
- npm is the package manager of record because `package-lock.json` is committed. Do not mix in another lockfile without discussion.
- There is no test setup yet. If adding tests, confirm the desired framework first.

### Risky areas to be careful with

1. **External PDF host**: 636 generated URLs assume exact remote folder/file names. A host change breaks reading without a build error.
2. **Broader nav promises**: `/philosophy`, `/politics`, `/novels`, and `/languages` are linked from the home page/navbar but do not exist.
3. **Mass duplication**: 41 reader layouts, 41 reader pages, and 41 chapter files mean a naive edit can require 41 identical changes and drift easily.
4. **PDF viewer/runtime**: a 3.12.0 viewer package loads a 3.11.174 pdf.js worker from unpkg. Treat viewer/worker changes as a compatibility-sensitive area.
5. **URL encoding**: two single-level catalogs use raw spaces in PDF URLs; the rest use `%20`. Do not assume all generated URLs are encoded the same way.
6. **Asset leftovers**: `favicon.iconn`, `icon.pngggg`, unused logo/SVG files, and a missing `/apple-touch-icon.png` should be confirmed before cleanup.
7. **No verification harness**: no tests, no typecheck script, no lint run in this pass, and no CI. Changes need careful manual verification until tooling is added.

## Decisions made during this pass

- Treated the workspace as one project, not a monorepo.
- Did not probe the external PDF host or CDN; only recorded URLs found in source.
- Did not run install/build/lint/test/typecheck because dependencies are absent and the task was read-only.
- Did not inspect `.git` internals beyond status and recent commit subjects.
- Did not read or print secrets. No `.env` file exists in the checkout.
- Created only `report/` markdown files; no source file was changed.

## Open questions for the owner

1. Are `/philosophy`, `/politics`, `/novels`, and `/languages` intentional future sections, or should those links be removed for now?
2. Is `high-school-books.vercel.app` the canonical/long-term PDF host? Who owns it, and should its base URL become an environment variable?
3. Why do Civic Education and Further Mathematics have no SSS 1/2/3 split while the other 13 subjects do?
4. Are `favicon.iconn`, `icon.pngggg`, the unused public SVGs/logo, and the many stale copied path comments intentional leftovers that we can clean up?
5. What is the intended deployment setup for this frontend — which Vercel project/domain, and should deployment config be committed?
6. Should the PDF.js worker be bundled/locked to the same version as `@react-pdf-viewer/core` instead of loaded from unpkg?
7. Do you want a test framework and a `typecheck` script added as the first tooling change?

## Suggested next steps

1. Confirm the top five questions above.
2. If the app is production-facing, fix or remove the four dead navigation links.
3. Add a small test suite around catalog generation and reader index/prev/next logic before refactoring duplicated structures.
4. Centralize the repeated catalog/reader pattern behind shared config/components, one subject at a time, rather than a risky big-bang rewrite.
5. Decide a PDF hosting/worker strategy and capture deployment settings in the repo.
6. Clean stale comments and stray asset filenames only after confirmation.
