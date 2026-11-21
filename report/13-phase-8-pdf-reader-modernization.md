# Phase 8 — PDF Reader Modernization Report

## 1. Executive summary
Phase 8 modernized the shared High School PDF reader shell while preserving all educational content and reader routing. The reader now has an academic header with Pan-African Library identity, explicit chapter number and actual chapter title, subject/level context, a catalog back link, clearer previous/next navigation, a design-system loading state, and a recoverable document error state with retry.

The implementation stayed inside the existing shared reader architecture. Chapter data files, chapter URLs, PDF URLs, chapter ordering, previous/next calculations, dependencies, and the documented PDF.js worker URL were not changed. TypeScript, lint, diff checks, and the production build passed. Browser verification covered seven viewport widths in light and dark themes, navigation, first/last chapter behavior, direct and level catalog routes, loading, error, retry, and actual PDF rendering with a CDP-served fixture.

## 2. Pre-implementation inventory
A pre-change baseline was captured before any source edit.

| Item | Baseline |
|---|---:|
| Chapter data files | 41 |
| Catalogs / subject-level routes | 41 |
| Chapter entries | 636 |
| Reader page implementations | 41 |
| Reader layouts | 41 |
| Basepath exports | 41 |
| Chapter-data SHA-256 | `bd2d7525acbeac1196fdc8ebeaf2c6fd61455053468304c8b320739ad86322d1` |
| Previous/next logic SHA-256 | `b519e3ae3d369f7a336087e9e4a0ff3a2bbfa0f1673c993f5f8ba61c49eb2dfd` |
| PDF host | `https://high-school-books.vercel.app` |
| Worker URL | `https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js` |

The baseline reader used one shared `ReaderClient.tsx`, one shared `Breadcrumb.tsx`, 41 identical-pattern reader pages, and 41 reader layouts that offset AppShell padding with `-mx-6` and negative reader margins. All 41 route pages imported static chapter arrays, resolved `current` with `chapters[chapterNumber - 1]`, and computed `prevChapter` / `nextChapter` from `basePath` and array length.

## 3. Files created
No new application source files were created.

The only new project artifact from Phase 8 is this report:

- `report/13-phase-8-pdf-reader-modernization.md`

## 4. Files modified
Shared reader and shell files:

- `frontend/app/components/common/ReaderClient.tsx`
- `frontend/app/components/AppShell.tsx`

Reader route files:

- All 41 `frontend/app/high-school/**/reader/[chapter]/page.tsx` files
- All 41 `frontend/app/high-school/**/reader/layout.tsx` files

Changes to the 41 page files were limited to forwarding two existing values to the shared reader:

```tsx
title={current.title}
chapterNumber={chapterNumber}
```

Changes to the 41 layouts were limited to replacing `className="min-h-screen -mx-6"` with `className="h-full"` so the reader no longer depends on negative-margin shell offsets.

Unmodified protected files included:

- All 41 `chapters.ts` files
- `frontend/app/high-school/utils.ts`
- All catalog pages
- `frontend/package.json`
- `frontend/package-lock.json`
- `frontend/app/components/common/Breadcrumb.tsx`

## 5. Reader shell redesign
`AppShell` still hides the global navbar, footer, and skip link on reader routes, preserving reader isolation. Its reader branch now renders `main#main-content` as `h-dvh` with a full-height wrapper instead of adding global page padding.

`ReaderClient` now fills the viewport with a three-part shell:

- Sticky academic header.
- Scrollable document region.
- Full-height rounded document surface using semantic `bg-card`, `border-line`, and `shadow-card` tokens.

The previous `-mt-16` / `md:-mt-28` offset hacks were removed.

## 6. Header and institutional identity
The reader header now shows:

- Pan-African Library logo and `APP_NAME` text, linked to `/`.
- Desktop breadcrumb via the unchanged shared `Breadcrumb` component.
- Subject and class-level context, for example `History · SSS 1`, or `Civic Education` for direct catalogs.
- A visible `Chapter N` badge.
- The actual chapter title from `current.title`, for example `History for SSS 1 — Chapter 1`.
- A visible `Catalog` link back to the relevant catalog route.

The old filename-derived header label such as `Chapter 1` remains only as a fallback when no title prop is supplied.

## 7. Chapter metadata forwarding
All 41 reader pages now pass `current.title` and `chapterNumber` to `ReaderClient`. No chapter data file was modified.

Post-change verification confirmed:

- 41/41 reader pages contain `title={current.title}`.
- 41/41 reader pages contain `chapterNumber={chapterNumber}`.
- 41/41 chapter data files remain unchanged.
- Chapter-data SHA-256 remains `bd2d7525acbeac1196fdc8ebeaf2c6fd61455053468304c8b320739ad86322d1`.

## 8. Chapter navigation
Previous/next navigation remains calculated only in the existing 41 route files. The shared reader only renders the provided links.

Preserved behavior:

- First chapter has no previous link.
- Last chapter has no next link.
- Middle chapters render both links.
- Previous and next links are rendered only when the route supplies a truthy URL.
- No disabled or misleading navigation controls were added.

Post-change previous/next logic SHA-256 remains `b519e3ae3d369f7a336087e9e4a0ff3a2bbfa0f1673c993f5f8ba61c49eb2dfd`.

Runtime navigation was verified with a CDP-served PDF fixture:

- `/reader/1` → Next → `/reader/2`, heading `History for SSS 1 — Chapter 2`.
- `/reader/2` → Previous → `/reader/1`, heading `History for SSS 1 — Chapter 1`.
- `/reader/15` had no next link and previous href `/high-school/history/sss-1/reader/14`.

## 9. Loading state
The viewer now uses a custom `renderLoader` state with:

- `role="status"` and `aria-live="polite"`.
- Design-system spinner, card surface, and semantic text tokens.
- `Preparing the document` heading.
- Percentage text and progress bar when the viewer supplies a finite percentage.
- Graceful `Loading the PDF reader…` fallback when no percentage is available.

Runtime verification with a delayed CDP-served PDF confirmed the `Preparing the document` state appeared before the document rendered.

## 10. Error state and retry
The viewer now uses `renderError` with the existing `ErrorState` component.

Error behavior includes:

- `This document could not be opened` title.
- Safe display of viewer error message when available.
- Friendly fallback message when no error message is available.
- `Try again` button that remounts the viewer with an incremented React key.
- A `Catalog` link in the header remains available for recovery.

Runtime verification with a forced 404 fixture confirmed the error state appeared, and after the fixture was restored the `Try again` button remounted the viewer and rendered the document.

## 11. PDF viewer configuration
The underlying viewer configuration was intentionally conservative:

- `@react-pdf-viewer/core` `Viewer` and `Worker` remain in use.
- Worker URL remains exactly `https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js`.
- `fileUrl={file}` still receives the unchanged chapter PDF URL.
- No PDF host migration was performed.
- No local worker path was introduced.
- No `default-layout` plugin was added.
- No PDF content filters, recoloring, or transform hacks were applied.

## 12. Design-system adoption
The reader shell now consumes the existing semantic tokens rather than legacy `gray-*` colors:

- `bg-page`, `bg-card`, `bg-sunken`, `bg-subtle`
- `text-ink`, `text-ink-secondary`, `text-ink-muted`, `text-gold-text`
- `border-line`, `border-line-strong`
- `shadow-card`
- `rounded-card`, `rounded-control`
- `duration-fast`, `duration-base`, `ease-academic`
- `type-caption`, `type-nav`, `type-card`, `type-h2`

Gold is used only as a subtle chapter-badge surface/text treatment, not as low-contrast body text.

## 13. Typography
Typography follows the established system:

- Brand text uses Inter via `font-sans`.
- Chapter heading and prominent labels use Source Serif 4 through `type-h2`.
- Metadata and status text use `type-caption`.
- Navigation and controls use `type-nav`.

The title uses `truncate` to prevent long chapter names from breaking the header at small widths.

## 14. Responsive layout
Browser checks were run at:

- 320×844
- 375×844
- 390×844
- 430×844
- 768×900
- 1024×900
- 1440×900

Across all widths and both themes:

- `overflowX` was `0`.
- Header, chapter badge, chapter title, catalog link, and navigation controls remained visible.
- The document region retained usable height.
- Previous controls were absent on chapter 1.
- Next controls were present on chapter 1.
- No layout overflow or clipped interactive controls were observed.

## 15. Light/dark verification
Both themes were exercised at every tested viewport width using `prefers-color-scheme`.

Observed body backgrounds:

- Light: `rgb(248, 245, 235)` (Ivory `page`)
- Dark: `rgb(12, 23, 17)` (dark `page`)

The header background tracked the semantic card surface in both themes. No manual theme toggle was added; theme remains system-driven.

## 16. Accessibility
Accessibility improvements and preserved behavior:

- Brand link has `aria-label="Pan-African Library home"`.
- Chapter navigation remains labeled `Previous Chapter` and `Next Chapter`.
- Header navigation uses `<nav aria-label="Chapter navigation">`.
- Document region uses `aria-label="PDF document viewer"`.
- Loading state uses `role="status"` and `aria-live="polite"`.
- Error state uses the existing `ErrorState` with `role="alert"`.
- Decorative icons are `aria-hidden="true"`.
- Interactive controls retain global focus-visible styling from the design system.
- Reader isolation from the global skip link was preserved because the reader supplies its own compact navigation and catalog link.

Final browser checks reported no console warnings, console errors, or uncaught exceptions.

## 17. 404 investigation
The Phase 7 note about `Failed to load resource: the server responded with a status of 404 (Not Found)` was investigated before source changes.

Findings:

- Baseline production-style browser navigation to `/high-school/history/sss-1/reader/1` returned the reader document `200`.
- The baseline PDF request to `https://high-school-books.vercel.app/History/SSS%201/Chapter%201.pdf` returned `200`, MIME type `application/pdf`, content length `226080`.
- No non-success responses or failed local resources were observed in the baseline browser capture.
- The final fixture-based browser suite also produced no non-success application responses.
- During later external-network retries, the PDF host timed out rather than returning `404`.

Conclusion: the reported 404 was not reproducible in the current code path. No application source change was made to hide or mask it. The exact original cause remains unidentified; the available evidence points to a transient external resource/network condition rather than a reader route or PDF mapping defect.

## 18. PDF rendering verification
Rendering was verified in two ways:

1. Pre-change baseline with the live external PDF:
   - History SSS 1 Chapter 1 PDF returned `200`.
   - Viewer rendered 5 canvases.
   - Sampled canvases contained non-white content.
   - Body text contained actual PDF chapter text such as `CHAPTER 1 WHAT IS HISTORY?`.

2. Post-change with a CDP-served local PDF fixture:
   - The fixture was fulfilled at the unchanged external PDF request URL without modifying source files.
   - At 390×844, one canvas rendered with sampled non-white content.
   - At 1440×900, one canvas rendered with sampled non-white content after using a full-canvas sample.
   - Last chapter `/reader/15` also rendered the fixture.
   - Loading, error, and retry paths were all exercised with the same fixture mechanism.

Post-change external PDF rendering could not be completed because `https://high-school-books.vercel.app` began timing out after repeated browser checks. The application correctly showed the new loading state while the external request remained pending.

## 19. Content and route preservation
Post-change source checks confirmed:

| Item | Count / result |
|---|---:|
| Chapter data files | 41 |
| Chapter entries | 636 |
| Reader pages | 41 |
| Reader layouts | 41 |
| Pages forwarding `current.title` | 41/41 |
| Pages forwarding `chapterNumber` | 41/41 |
| Layouts using `h-full` | 41/41 |
| Chapter-data SHA-256 unchanged | Yes |
| Previous/next logic SHA-256 unchanged | Yes |
| PDF host unchanged | Yes |
| PDF URL construction unchanged | Yes |
| Chapter order/titles/numbering unchanged | Yes |

No `chapters.ts`, catalog page, homepage, Coming Soon page, global navbar, footer, or package file was modified in Phase 8.

## 20. Dependencies
No dependencies were added, removed, upgraded, or downgraded.

Relevant installed versions remain:

- `@react-pdf-viewer/core`: declared `^3.12.0`, installed `3.12.0`
- `@react-pdf-viewer/default-layout`: declared `^3.12.0`, installed `3.12.0`
- `pdfjs-dist`: `3.11.174`
- `next`: `16.1.6`
- `react`: `19.2.4`
- `react-dom`: `19.2.4`

`package.json` and `package-lock.json` were not modified.

## 21. TypeScript
Command:

```bash
npx tsc --noEmit
```

Result: passed with no output.

## 22. Lint
Command:

```bash
npm run lint
```

Result: passed.

Non-blocking existing warning:

```text
[baseline-browser-mapping] The data in this module is over two months old. To ensure accurate Baseline data, please update: npm i baseline-browser-mapping@latest -D
```

`git diff --check` also passed.

## 23. Build
Command:

```bash
npm run build
```

Result: passed.

- Next.js `16.1.6` with Turbopack.
- Compiled successfully.
- TypeScript check passed in build.
- Static pages generated: 65/65.
- Route count remained 65, matching Phase 7.
- All 41 dynamic reader routes remained present.

## 24. Runtime verification
Production server verification used:

```bash
npm run start -- --hostname 127.0.0.1 --port 3000
```

Observations:

- Home route returned `200`.
- Reader routes remained server-rendered dynamic routes.
- No new runtime error boundaries, route handlers, or APIs were introduced.
- The AppShell reader branch remained active and isolated.

## 25. Browser verification
Final browser verification used `/usr/bin/google-chrome` with CDP and `--remote-allow-origins=*`.

Covered cases:

- 7 viewport widths × 2 color schemes: 14 checks.
- First chapter navigation and return via previous link.
- Last chapter boundary behavior.
- Direct subject: `/high-school/civic-education/reader/1`.
- Additional subject: `/high-school/physics/sss-1/reader/1`.
- Delayed PDF loading state.
- Forced PDF error state.
- Retry after error.
- Actual PDF rendering with fixture.
- Console warning/error and uncaught exception capture.

Representative browser results:

- First chapter heading: `History for SSS 1 — Chapter 1`
- Chapter badge: `Chapter 1`
- Catalog link first chapter: `/high-school/history/sss-1`
- Next link first chapter: `/high-school/history/sss-1/reader/2`
- Previous link first chapter: absent
- Direct civic catalog link: `/high-school/civic-education`
- Physics catalog link: `/high-school/physics/sss-1`
- Last chapter next link: absent
- Last chapter previous link: `/high-school/history/sss-1/reader/14`
- Overflow: `0` at every tested viewport/theme
- Console errors/warnings: none in final suite
- Uncaught exceptions: none in final suite

## 26. Known limitations and next steps
Known limitations:

- The original Phase 7 404 was not reproducible; its exact cause remains unidentified.
- Post-change live external PDF rendering was not verified because `https://high-school-books.vercel.app` timed out during later checks.
- Post-change rendering was instead verified with a CDP-served local PDF fixture at the unchanged PDF request URL.
- No human visual review was performed.
- No Lighthouse or formal performance audit was run.
- The reader still intentionally hides the global navbar, footer, and skip link because of existing reader isolation behavior.

Recommended next step:

- Re-run a single live PDF render check against `https://high-school-books.vercel.app/History/SSS%201/Chapter%201.pdf` when the external host is responsive again. No source changes are expected.

Phase 9 was not started.
