# 02 — Project: `frontend` (Ubuntu Library)

## Purpose

Ubuntu Library is a read-only digital library frontend for African educational content. The implemented product is a high-school textbook browser: users choose a subject, optionally choose SSS 1/2/3, browse a generated list of chapters, and read each chapter in an embedded PDF viewer.

The name and metadata say the broader ambition is "a digital library for African knowledge and learning" (`app/layout.tsx:20-22`). The landing page advertises High School Books, Philosophy, Politics, African Novels, and Languages, but only High School has routes in this workspace.

## Architecture

### Entry points and route tree

- `app/layout.tsx` is the root App Router layout. It loads Geist fonts, global CSS, `Navbar`, `main`, and `Footer`. Navbar/Footer hide themselves on paths containing `/reader`.
- `app/page.tsx` is `/`, a client component with five category cards.
- `app/high-school/page.tsx` is `/high-school`, a client component with 15 subject cards.
- Subject index pages (`app/high-school/<subject>/page.tsx`) either:
  - show three SSS level cards for 13 subjects, or
  - directly render `BookList` for the two single-level subjects.
- Level pages (`.../sss-N/page.tsx`) are server components that render `BookList` with subject text, description, generated chapter data, and a reader base path.
- Chapter files (`.../chapters.ts`) export `Array.from(...)`-generated chapter arrays plus a reader base path.
- Reader route (`.../reader/[chapter]/page.tsx`) is a client component using `useParams()`. It validates the numeric chapter, computes prev/next reader URLs, and dynamically imports `ReaderClient` with `ssr: false`.
- `ReaderClient.tsx` renders breadcrumb, title, navigation arrows, and the PDF viewer.

### Data flow

```text
chapters.ts (static generated array)
  -> BookList cards link to `${basePath}/${index + 1}`
  -> reader/[chapter]/page.tsx reads chapter from URL
  -> selects chapters[chapterNumber - 1] and computes prev/next
  -> ReaderClient renders remote PDF URL through @react-pdf-viewer
  -> browser fetches PDF from https://high-school-books.vercel.app
```

All chapter metadata is compiled into the frontend; there is no API fetch for catalog data. The PDF load itself is a browser-side fetch by the viewer.

### Folder structure and repetition

- 15 subjects exist:
  - 13 with three levels: accounting, agricultural-science, biology, chemistry, commerce, economics, english, english-literature, geography, government, history, mathematics, physics.
  - 2 with no SSS level: civic-education, further-mathematics.
- 41 catalogs total (39 level catalogs + 2 single-level catalogs).
- 636 chapter entries total.
- 41 reader layouts, 41 reader `[chapter]` pages, 41 chapter data files, 41 catalog pages.
- 38 reader layout files are byte-identical. The three English Literature layouts differ only in the stale first-line comment.
- 38 reader page files are structurally identical; the three English Literature copies differ mainly by a leading comment/blank line.
- 61 source files use `"use client"` — most subject/level pages, all 41 reader pages, and the shared interactive components.

## Key files

| File | Responsibility |
|---|---|
| `frontend/app/layout.tsx` | Global fonts, metadata (`Ubuntu Library`), dark-mode body classes, root navbar/main/footer. Metadata declares an Apple touch icon that does not exist in the repo. |
| `frontend/app/page.tsx` | Home landing page and category links. Four of the five links currently have no matching routes. |
| `frontend/app/globals.css` | Tailwind 4 import, CSS variables, theme hooks for Geist fonts, basic body colors/font fallback. |
| `frontend/app/components/Navbar.tsx` | Fixed responsive navigation, active-link styling, mobile menu state, logo image. Hidden on any path containing `/reader`. |
| `frontend/app/components/footer.tsx` | Copyright footer, hidden on reader paths. |
| `frontend/app/components/common/BookList.tsx` | Shared catalog card grid. Defines `Chapter`, derives the subject link from `basePath`, and links cards to numeric reader routes. |
| `frontend/app/components/common/Breadcrumb.tsx` | Builds breadcrumbs from `usePathname()`, truncating at `reader`; desktop full version and mobile last-crumb version. |
| `frontend/app/components/common/ReaderClient.tsx` | Shared PDF reader UI. Uses `Worker`/`Viewer`, decodes filename for title, renders prev/next links, shows "No book selected" fallback. |
| `frontend/app/high-school/page.tsx` | Subject index data (15 subjects) and grid UI. |
| `frontend/app/high-school/utils.ts` | Single constant `HIGH_SCHOOL_BASE_URL = "https://high-school-books.vercel.app"`. |
| Representative `.../chapters.ts` | Generates titles like `Economics for SSS 1 — Chapter N` and URLs like `${HIGH_SCHOOL_BASE_URL}/Economics/SSS%201/Chapter%20N.pdf`, then exports a reader base path. |
| Representative `.../page.tsx` | Thin wrapper passing subject, description, chapters, and basePath into `BookList`. |
| Representative `.../reader/[chapter]/page.tsx` | URL param parsing, invalid chapter message, prev/next URL calculation, dynamic reader mount. |
| Representative `.../reader/layout.tsx` | Removes root layout padding with `-mx-6` so the reader can fill the screen. |

## Data

### Catalog inventory

| Subject | SSS 1 | SSS 2 | SSS 3 | Single-level |
|---|---:|---:|---:|---:|
| Accounting | 14 | 25 | 9 | — |
| Agricultural Science | 17 | 21 | 11 | — |
| Biology | 10 | 13 | 10 | — |
| Chemistry | 10 | 14 | 7 | — |
| Commerce | 24 | 22 | 16 | — |
| Economics | 17 | 16 | 19 | — |
| English | 30 | 27 | 23 | — |
| English Literature | 9 | 9 | 8 | — |
| Geography | 19 | 25 | 14 | — |
| Government | 10 | 12 | 9 | — |
| History | 15 | 16 | 20 | — |
| Mathematics | 19 | 19 | 13 | — |
| Physics | 14 | 16 | 12 | — |
| Civic Education | — | — | — | 10 |
| Further Mathematics | — | — | — | 12 |

### External resources

- PDF host constant: `https://high-school-books.vercel.app` in `app/high-school/utils.ts:1`.
- PDF worker URL: `https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js` in `ReaderClient.tsx:69`.
- Fonts: Google Geist/Geist Mono via `next/font/google` in `app/layout.tsx`.
- No API client code, no REST/GraphQL API, no database, no ORM, no migrations, and no schemas.

### Environment variables

None. No `process.env`, `NEXT_PUBLIC_*`, or `.env` files are used or present.

## Conventions

- TypeScript strict mode; `strict: true` in `tsconfig.json`.
- `@/*` path alias is used for shared components and the base URL (`@/app/...`).
- Folders are lowercase kebab-case; generated export names are PascalCase plus suffix: e.g. `EconomicsSSS1chapters`, `EconomicsSSS1basePath`, `CivicEducationchapters`.
- Pages and shared components use default exports; chapter arrays/base paths use named exports.
- Double quotes and semicolons dominate, with some inconsistencies in the footer and chapter files (missing trailing semicolon on `basePath`).
- Styling is Tailwind utility classes directly in JSX, with a consistent blue/light/dark visual language: `zinc`, `blue`, `rounded-2xl`, `shadow-sm`, `dark:` variants.
- Animation uses `framer-motion` on navigation grids and book cards; icons come from `lucide-react`.
- Interactive pages declare `"use client"`; catalog wrapper pages remain server components, but they import a client `BookList`.
- Local state is limited to the Navbar mobile menu. Routing state comes from `usePathname()`/`useParams()`. No global state manager.
- Error handling is minimal: `Invalid chapter` for out-of-range/NaN chapters, `No book selected` for an empty file prop, loader for PDF initialization. No React error boundary or fetch error UI.
- Logging: none.
- Testing: none.

## Quality notes

### Missing tests

No test files, test script, test runner, or test config exist. Given the highly repetitive route/data structure, unit tests for chapter generation and reader index calculations would be low-cost and useful.

### Duplication

- The 41 reader layouts are effectively one file repeated 41 times.
- The 41 reader pages are the same logic repeated with different import symbols.
- Chapter files repeat the same `Array.from` pattern with subject/level/count differences.
- Subject index pages repeat the same card grid with only subject names/hrefs/icons changed.
- There is no shared factory/config that drives this catalog.

### Risky or fragile areas

1. **Broken links**: home page and navbar link to `/philosophy`, `/politics`, `/novels`, and `/languages`; no such routes exist.
2. **External PDF dependency**: all 636 chapter URLs assume a very specific remote folder/file naming scheme. No validation, fallback, or local copy exists.
3. **PDF worker mismatch**: `@react-pdf-viewer/core` is 3.12.0, but the worker is pinned to `pdfjs-dist@3.11.174` from unpkg. This may work, but it is an unpinned-by-package-manager runtime dependency from a third-party CDN.
4. **URL encoding inconsistency**: most PDF paths use `%20`; `civic-education/chapters.ts` and `further-mathematics/chapters.ts` use literal spaces in the URL template.
5. **Stale comments**: 216 line comments were found; many are copied path comments such as `// app/high-school/history/reader/layout.tsx` in non-history files. These are misleading, not functional.
6. **Dependency unused**: `@react-pdf-viewer/default-layout` is declared but never imported. It pulls in a large plugin subtree in the lockfile.
7. **Asset leftovers**: `app/favicon.iconn`, `app/icon.pngggg`, and `public/images/UbuntuLibraryLogo.png` are not referenced. `app/icon.png` and `app/favicon.ico` are large enough to be worth checking. Metadata references `/apple-touch-icon.png`, which does not exist.
8. **BookList link derivation**: `basePath.split('/').slice(0, -2).join('/')` works for the current two path shapes but is implicit string manipulation rather than a prop; changes to reader URL shape could silently break the subject link.
9. **Client-heavy rendering**: simple static pages are client components, shipping more JS than necessary. Reader pages are deliberately client-side because `useParams()` and the PDF viewer need browser code.
10. **No TODO/FIXME markers** were found in source, so intentional unfinished work is not documented in code.

### Out-of-date or unusual dependency signals

- Next `16.1.6`, React `19.2.4`, Tailwind `4.1.17` are recent; this is not an old stack.
- `eslint-config-next` is pinned at `16.0.1` while Next resolves to `16.1.6`; confirm this is intentional.
- npm lock resolves almost everything through `registry.npmmirror.com`.

## How to run, build, and test

From `frontend/`, once dependencies are installed:

```bash
npm run dev     # development server on http://localhost:3000
npm run build   # production Next build
npm run start   # serve the production build
npm run lint    # ESLint flat config
```

No test command exists. A typecheck could be done with `npx tsc --noEmit` if dependencies are installed, but there is no project script for it, and `tsconfig.json` has `incremental: true`, which can write build info. None of these commands were run during this read-only study.

Because there is no backend in this workspace, the app should render its catalogs without server-side data, but PDF reading requires network access to the external Vercel PDF host and the unpkg worker.
