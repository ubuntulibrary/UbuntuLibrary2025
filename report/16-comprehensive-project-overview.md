# Pan-African Library — Comprehensive Project Overview

**Document type:** Portfolio project overview
**Application:** Pan-African Library frontend
**Repository:** `/home/adesina-olagunju/Documents/PanAfricanLibrary`
**Frontend workspace:** `/home/adesina-olagunju/Documents/PanAfricanLibrary/frontend`
**Last verified:** 2026-11-21
**Current release status:** Functionally complete; conditionally ready for deployment

---

## 1. Executive summary

Pan-African Library is a modern digital library frontend focused on African educational content. The implemented product is a high-school textbook browser that lets users move from a curated homepage to subject directories, class-level catalogs, chapter lists, and an in-app PDF reader.

The application is not a demo shell. It contains a substantial, verified content model: **15 subjects**, **41 catalogs**, **636 chapters**, **41 dynamic reader implementations**, and **636 reader URLs**. It also includes a reusable design system, accessible responsive navigation, server-rendered catalog pages, a client-side PDF reader with loading and retry states, SEO metadata, branded error states, and a custom dependency-free QA suite.

The project was built as a controlled modernization of an earlier “Ubuntu Library” codebase. Rather than rewriting the educational data or changing protected routes and PDF mappings, the work preserved the existing content structure while introducing a new academic identity, design language, application shell, metadata system, and verification workflow.

From an engineering perspective, the project demonstrates:

- Server-first Next.js App Router architecture with targeted client interactivity.
- Large-scale static content modeled in TypeScript and validated by deterministic QA scripts.
- Reader isolation with a dedicated full-viewport PDF experience.
- A token-based Tailwind CSS design system with light/dark theme support.
- Accessible navigation, keyboard behavior, focus management, and reduced-motion support.
- End-to-end QA across static checks, runtime HTTP checks, browser automation, metadata rendering, and live PDF probing.

---

## 2. Project purpose

African educational resources are often fragmented across links, downloads, and inconsistent reading experiences. Pan-African Library provides a single, calm, discoverable interface for browsing textbook catalogs and reading chapters online.

The product vision can be summarized as:

> African knowledge, presented with academic clarity and modern digital-library usability.

The application aims to make it easy for students, teachers, and researchers to:

- Discover available high-school subjects.
- Browse textbooks by subject and Senior Secondary School level.
- Open chapter-by-chapter PDFs without leaving the library experience.
- Navigate between chapters using predictable previous/next controls.
- Return quickly to catalog or subject pages.
- Use the interface on mobile, tablet, and desktop screens.
- Read comfortably with system light or dark appearance.

The library deliberately avoids fabricated statistics, invented partnerships, or placeholder content presented as real. Categories that are not yet populated are shown as honest **Coming Soon** pages.

---

## 3. What the application does

Pan-African Library currently supports one fully populated collection: **High School**.

A typical user journey is:

1. **Landing page**
   The user arrives at `/` and sees the library mission, five collection cards, a learning-journey explanation, an about section, and a call to action.

2. **High School hub**
   The user opens `/high-school`, sees subject categories, and can filter subjects using client-side search.

3. **Subject selection**
   The user chooses a subject such as History, Biology, Mathematics, or English Literature.

4. **Level or direct catalog**
   - Most subjects branch into `SSS 1`, `SSS 2`, and `SSS 3` catalogs.
   - Two subjects, **Civic Education** and **Further Mathematics**, use a single direct catalog.

5. **Chapter catalog**
   The user sees a card-based list of chapters with chapter titles and direct links into the reader.

6. **PDF reader**
   The user opens a chapter at `/high-school/.../reader/<chapter>`. The app renders a dedicated reader interface with chapter context, previous/next controls, catalog return link, loading state, and retryable error state.

7. **Navigation and return paths**
   Breadcrumbs, subject/catalog links, and the reader catalog link let users move back through the hierarchy without losing context.

Additional top-level collection routes for Philosophy, Politics, African Novels, and Languages are implemented as polished Coming Soon pages, which makes the navigation honest and complete.

---

## 4. Core features

### 4.1 Curated homepage

The homepage is composed of five server-rendered sections:

- `HomeHero` — primary mission statement and entry points.
- `CollectionGrid` — five collection cards, one available and four Coming Soon.
- `LearningJourney` — explanation of the browse-to-read workflow.
- `AboutLibrary` — institutional and educational context.
- `HomeCallToAction` — final route into the High School collection.

The homepage uses the verified official Pan-African Library logo and an Open Graph social preview image.

### 4.2 High School discovery

The High School experience includes:

- A subject directory with **15 subject cards**.
- Client-side subject search with an accessible live result count.
- An empty state when no subject matches the query.
- Centralized subject configuration with explicit structure: `levels` or `direct`.
- Clear visual distinction between level-based subjects and direct catalogs.
- Subject descriptions, icons, and metadata.

### 4.3 Catalog browsing

Each catalog is rendered through a shared `BookList` component that provides:

- Breadcrumb navigation.
- Chapter count badge.
- Level label or “Complete catalog” label.
- Card-based chapter listing.
- Direct links to chapter reader URLs.
- Empty state handling.
- Subject return link.
- Special copy for direct catalogs explaining the single-catalog structure.

### 4.4 PDF reader

The reader is the most specialized part of the application. It provides:

- A compact one-row reader toolbar.
- Chapter number badge and full document title.
- Subject and SSS level context.
- Previous and next chapter buttons with 44px hit areas.
- Catalog return link.
- Full-viewport PDF area.
- Branded loading indicator with optional percentage.
- Branded error state with retry action.
- Branded “Chapter not found” state for invalid chapter numbers.
- Global navigation suppression so the PDF gets the full available viewport.

The compact reader toolbar was specifically tuned to maximize reading area. At 1440×900, the header is approximately **69px** tall and the PDF viewer receives approximately **831px** of height.

### 4.5 Accessible navigation and shell

The application shell provides:

- Skip-to-content link on non-reader routes.
- Sticky global navbar.
- Desktop primary navigation.
- Accessible mobile menu with `aria-expanded`, `aria-controls`, `aria-hidden`, and `inert`.
- Escape-key menu closing and focus return.
- Active navigation state using `aria-current`.
- Shared footer with navigation and institutional identity.
- Full breadcrumb on desktop and compact “Back” navigation on mobile.
- Complete removal of global navigation, footer, and skip link on reader routes.

### 4.6 Coming Soon collections

Philosophy, Politics, African Novels, and Languages are implemented as polished destination pages rather than dead links. Each includes:

- Unique page metadata.
- A reusable `ComingSoonPage` layout.
- Honest status messaging.
- Links back to Home and High School.
- No invented books, release dates, waitlists, or download actions.

### 4.7 SEO and metadata

The application includes centralized metadata helpers that generate:

- Page titles with a global title template.
- Descriptions.
- Canonical URLs when a valid production origin is configured.
- Open Graph metadata.
- Twitter card metadata.
- Social preview image references.
- Robots directives.
- `robots.txt`.
- Noindex behavior for the 404 page.

Canonical URLs are environment-gated. If `NEXT_PUBLIC_SITE_URL` is not set to a valid public origin, the app intentionally avoids emitting canonical or absolute social image URLs. This prevents incorrect URLs from being published before a production domain is known.

Reader pages use canonical URLs that point to the stable reader base route rather than an individual chapter, avoiding unnecessary chapter-specific indexing noise.

---

## 5. Content model and scale

Educational content is stored as static TypeScript data. There is no CMS, database, or external content API for subjects, catalogs, chapter titles, or chapter ordering.

### 5.1 Content hierarchy

```text
High School
  ├── Subject
  │     ├── SSS 1 catalog → chapters
  │     ├── SSS 2 catalog → chapters
  │     └── SSS 3 catalog → chapters
  └── Direct subject
        └── Complete catalog → chapters
```

### 5.2 Verified content inventory

| Item | Count |
|---|---:|
| Subjects | 15 |
| Level-based subjects | 13 |
| Direct-catalog subjects | 2 |
| Catalogs | 41 |
| SSS level catalogs | 39 |
| Direct catalogs | 2 |
| Chapter data files | 41 |
| Chapter entries | 636 |
| Reader page implementations | 41 |
| Reader layouts | 41 |
| Concrete reader URLs | 636 |
| Previous chapter links | 595 |
| Next chapter links | 595 |

### 5.3 Subject catalog

The 15 configured subjects are:

- Accounting
- Agricultural Science
- Biology
- Chemistry
- Civic Education *(direct catalog)*
- Commerce
- Economics
- English
- English Literature
- Further Mathematics *(direct catalog)*
- Geography
- Government
- History
- Mathematics
- Physics

### 5.4 Chapter distribution

| Subject | SSS 1 | SSS 2 | SSS 3 | Total |
|---|---:|---:|---:|---:|
| History | 15 | 16 | 20 | 51 |
| Agricultural Science | 17 | 21 | 11 | 49 |
| Biology | 10 | 13 | 10 | 33 |
| Chemistry | 10 | 14 | 7 | 31 |
| Physics | 14 | 16 | 12 | 42 |
| Mathematics | 19 | 19 | 13 | 51 |
| English | 30 | 27 | 23 | 80 |
| Economics | 17 | 16 | 19 | 52 |
| Commerce | 24 | 22 | 16 | 62 |
| Accounting | 14 | 25 | 9 | 48 |
| Government | 10 | 12 | 9 | 31 |
| Geography | 19 | 25 | 14 | 58 |
| English Literature | 9 | 9 | 8 | 26 |
| Civic Education | — | — | — | 10 |
| Further Mathematics | — | — | — | 12 |
| **Total** |  |  |  | **636** |

### 5.5 Chapter data structure

Each catalog has a dedicated `chapters.ts` module exporting:

- A generated chapter array containing `{ title, file }` objects.
- A `basePath` value used to construct reader URLs.

Level-based catalogs generate titles in the form:

```text
<Subject> for SSS <n> — Chapter <chapter>
```

Direct catalogs generate titles in the form:

```text
<Subject> — Chapter <chapter>
```

All PDF URLs use the shared base host:

```text
https://high-school-books.vercel.app
```

The PDF.js worker is pinned separately:

```text
https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js
```

These values are protected by content-integrity QA checks.

---

## 6. Route architecture

The application uses the Next.js App Router with file-system routes.

### 6.1 Route inventory

| Route category | Count / detail |
|---|---:|
| Total `page.tsx` files | 101 |
| High-school `page.tsx` files | 96 |
| Static user routes | 60 |
| Top-level pages | 6 |
| Subject pages | 15 |
| SSS level catalog pages | 39 |
| Dynamic reader implementations | 41 |
| Concrete reader URLs | 636 |
| Metadata exports | 102 |
| Static build entries after `robots.txt` | 66 |

The distinction between route counts is important:

- **60 static user routes** are public-facing non-reader pages.
- **636 reader URLs** are concrete chapter URLs generated from 41 dynamic route implementations.
- **66 static build entries** include system routes such as `robots.txt`, icons, and not-found routes; this is not the same measure as user-facing routes.

### 6.2 Key route examples

| Purpose | Example route |
|---|---|
| Homepage | `/` |
| High School hub | `/high-school` |
| Subject directory | `/high-school/biology` |
| Level catalog | `/high-school/biology/sss-1` |
| Direct catalog | `/high-school/civic-education` |
| Chapter reader | `/high-school/biology/sss-1/reader/3` |
| Coming Soon collection | `/philosophy` |
| Robots | `/robots.txt` |
| 404 | Any unknown route |

---

## 7. System architecture

### 7.1 High-level architecture

```text
Browser
  │
  ▼
Next.js App Router
  │
  ├── Root Layout
  │     ├── Fonts
  │     ├── Global metadata
  │     ├── Theme colors
  │     └── AppShell
  │
  ├── Standard Pages
  │     ├── Skip link
  │     ├── Navbar
  │     ├── Main content
  │     └── Footer
  │
  ├── Reader Pages
  │     ├── Isolated full-height shell
  │     ├── Reader metadata layout
  │     └── Client reader page
  │           └── ReaderClient
  │                 └── PDF viewer + remote PDF
  │
  ├── Static TypeScript Data
  │     ├── subjects.ts
  │     ├── chapters.ts × 41
  │     └── navigation/config modules
  │
  └── Shared UI System
        ├── Button
        ├── AcademicCard
        ├── PageContainer
        ├── ErrorState
        ├── StatusBadge
        └── other reusable primitives
```

### 7.2 Rendering model

The application is server-first where possible:

- Root layout, homepage, subject pages, catalog pages, Coming Soon pages, reader layouts, metadata, and 404 are rendered on the server.
- Interactive islands are client components:
  - `AppShell`
  - `Navbar`
  - `Footer`
  - `Breadcrumb`
  - `SubjectDirectory`
  - `ReaderClient`
  - Reader chapter pages
  - Global error boundary

Reader pages use `useParams()` to resolve the chapter from the URL and compute previous/next links. The shared `ReaderClient` is imported dynamically with `ssr: false`, so the PDF viewer is mounted only in the browser.

### 7.3 Standard page request flow

For a route such as `/high-school/history/sss-1`:

1. Next.js matches the prerendered route.
2. Root layout supplies fonts, global metadata, and `AppShell`.
3. `AppShell` detects that the path is not a reader route.
4. It renders the skip link, global navbar, main landmark, and footer.
5. The server page renders `BookList` using the catalog’s static chapter data.
6. The browser hydrates the client islands for shell behavior and breadcrumb rendering.

### 7.4 Reader request flow

For a route such as `/high-school/english-literature/sss-1/reader/1`:

1. Next.js matches one of the 41 dynamic reader route patterns.
2. The reader layout supplies reader-specific metadata and a padding-free full-height wrapper.
3. `AppShell` detects `/reader` in the pathname and suppresses the global navbar, footer, and skip link.
4. The client reader page reads the chapter parameter and looks up the chapter in static data.
5. Previous and next chapter URLs are computed from the catalog’s base path.
6. `ReaderClient` is loaded in the browser.
7. The PDF worker and PDF document are requested from external hosts.
8. Loading, success, and error states are rendered inside the reader.

### 7.5 State management

There is no global state manager. State is intentionally local and minimal:

- `Navbar`: mobile menu open/closed state.
- `SubjectDirectory`: search query.
- `ReaderClient`: viewer retry key.
- Error boundary: provided by Next.js `reset`.

This keeps the application predictable and avoids unnecessary client-side complexity.

---

## 8. Reader subsystem

The reader is designed as a focused reading environment rather than a normal content page.

### 8.1 Isolation

On reader routes, the application shell removes:

- Global skip link.
- Global navbar.
- Global footer.
- Standard page padding.

The page uses full dynamic viewport height so the PDF area dominates the screen.

### 8.2 Viewer behavior

The PDF viewer uses `@react-pdf-viewer/core` with an explicit remote worker URL. Each chapter supplies a remote PDF URL from its catalog data file.

The viewer supports:

- Percentage-aware loading state.
- Accessible `role="status"` loading region.
- Retryable error state with `role="alert"`.
- Key-based remount to force a fresh PDF load on retry.
- Fallback title derived from the PDF filename when a title is absent.
- Chapter context derived from the current pathname.

### 8.3 Navigation boundaries

Chapter navigation is linear inside a catalog:

- First chapter: next link only.
- Middle chapter: previous and next links.
- Last chapter: previous link only.

There are **595** previous links and **595** next links across the 636-node reader graph, with 41 first nodes and 41 last nodes.

### 8.4 Invalid chapter handling

Invalid chapter values render a branded “Chapter not found” state with a link back to the catalog. These URLs currently return HTTP 200 with an in-app error state rather than a true server-level 404. This is a documented deployment consideration.

---

## 9. Design system and user experience

### 9.1 Design identity

The visual system combines:

- Heritage green.
- Deep green.
- Ivory reading surfaces.
- Academic gold accents.
- Restrained Pan-African red for cultural accents.
- Serif display typography.
- Sans-serif interface typography.

The design direction is documented in `frontend/DESIGN_SYSTEM.md`.

### 9.2 Typography

Fonts are loaded through `next/font/google`:

- **Inter** for interface text.
- **Source Serif 4** for headings and academic display text.

Shared typography utilities include:

- `type-hero`
- `type-h1`
- `type-h2`
- `type-card`
- `type-body`
- `type-secondary`
- `type-nav`
- `type-caption`

### 9.3 Theme and responsiveness

The application supports automatic light and dark appearance through `prefers-color-scheme`. There is no user-facing theme toggle.

The layout system uses reusable width tokens:

- Page: 1280px
- Reading: 720px
- Catalog: 1152px
- Wide: 1440px

Responsive behavior includes:

- Mobile-first spacing.
- Desktop primary navigation and mobile disclosure menu.
- Compact mobile breadcrumbs.
- Responsive catalog grids.
- Responsive reader toolbar with icon-only controls on small screens.
- Reduced-motion support.

### 9.4 Accessibility

Accessibility features include:

- Semantic landmarks.
- Exactly one visible `h1` per verified route.
- Skip link on standard pages.
- Keyboard-operable mobile menu.
- Escape-key handling and focus return.
- Visible focus rings.
- `aria-current` for active navigation.
- `aria-label` for icon-only actions.
- `aria-expanded` and `aria-controls` for disclosure state.
- `inert` for hidden mobile navigation.
- `role="status"` for loading.
- `role="alert"` for errors and empty/error states.
- Minimum 44px hit areas for primary and reader controls.
- Reduced-motion CSS overrides.

---

## 10. Technology stack

### 10.1 Runtime and framework

| Area | Technology | Version / detail |
|---|---|---|
| Framework | Next.js | 16.1.6 |
| UI runtime | React | 19.2.4 |
| DOM runtime | React DOM | 19.2.4 |
| Routing | Next.js App Router | File-system routes |
| Language | TypeScript | 5.9.3 |
| CSS | Tailwind CSS | 4.1.17 |
| CSS build | `@tailwindcss/postcss` | 4.1.17 |
| Linting | ESLint | 9.39.1 |
| Next lint config | `eslint-config-next` | 16.0.1 |
| Icons | `lucide-react` | 0.553.0 |
| PDF viewer | `@react-pdf-viewer/core` | 3.12.0 |
| PDF worker | `pdfjs-dist` worker | 3.11.174 via CDN |
| Fonts | `next/font/google` | Inter and Source Serif 4 |

Additional declared packages:

- `@react-pdf-viewer/default-layout` 3.12.0 is declared but not used by current app code.
- `framer-motion` 12.23.24 is declared but not used by current app code.

Both are candidates for future dependency cleanup after review.

### 10.2 Development scripts

`package.json` provides four npm scripts:

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

There is no npm `test` script. Verification is performed using TypeScript checks and the custom QA scripts described below.

### 10.3 Configuration

Important configuration files:

| File | Purpose |
|---|---|
| `frontend/next.config.ts` | Minimal Next.js configuration |
| `frontend/tsconfig.json` | Strict TypeScript configuration and `@/*` alias |
| `frontend/postcss.config.mjs` | Tailwind PostCSS integration |
| `frontend/eslint.config.mjs` | Flat ESLint configuration with Next.js presets |
| `frontend/app/globals.css` | Design tokens, global styles, typography utilities |
| `frontend/DESIGN_SYSTEM.md` | Design system documentation |
| `frontend/package.json` | Dependencies and scripts |
| `frontend/package-lock.json` | Locked dependency graph |

Node.js 20.9.0 or newer is required by Next.js 16.1.6. The project does not declare an `engines` field.

---

## 11. External services and runtime dependencies

The application has no application backend, but it does rely on several external resources:

| Resource | Purpose | Notes |
|---|---|---|
| `https://high-school-books.vercel.app` | Hosts all chapter PDFs | Hard runtime dependency; reliability is outside the app codebase |
| `https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js` | PDF.js worker | Pinned CDN worker URL |
| Google Fonts via `next/font/google` | Inter and Source Serif 4 | Fetched/optimized during build |
| npm registry | Dependency installation | Lockfile currently resolves tarballs through `registry.npmmirror.com` |

There is no authentication, database, content API, analytics provider, payment system, or server-side persistence layer.

---

## 12. Repository structure

```text
PanAfricanLibrary/
├── frontend/
│   ├── app/
│   │   ├── components/
│   │   │   ├── common/          # Breadcrumb, BookList, ReaderClient
│   │   │   ├── collections/     # Coming Soon collection data
│   │   │   ├── high-school/     # Subject configuration and discovery UI
│   │   │   ├── home/            # Homepage sections
│   │   │   └── ui/              # Reusable design-system primitives
│   │   ├── high-school/         # Subject, catalog, chapter, and reader routes
│   │   ├── lib/                 # Metadata and site URL helpers
│   │   ├── globals.css          # Design tokens and global styles
│   │   ├── layout.tsx           # Root layout
│   │   ├── robots.ts            # robots.txt generation
│   │   ├── not-found.tsx        # Branded 404
│   │   └── error.tsx            # Branded route error boundary
│   ├── public/images/           # Logo and social preview assets
│   ├── scripts/qa/              # Custom QA scripts
│   └── DESIGN_SYSTEM.md         # Design system reference
└── report/
    ├── 01–05 ...                # Discovery and pre-implementation reports
    ├── 06 ...                   # Phase 1 comprehensive audit
    ├── 07–14 ...                # Phase implementation reports
    ├── 15-phase-10-*            # Comprehensive QA/release readiness
    └── 16-comprehensive-project-overview.md
```

---

## 13. Quality assurance approach

Phase 10 introduced ten dependency-free Node ESM QA scripts under `frontend/scripts/qa/`.

### 13.1 Static integrity checks

The static scripts verify:

- Expected subject inventory.
- Catalog and chapter counts.
- Chapter title and PDF URL templates.
- Base path consistency.
- Reader-page structure.
- Previous/next calculation patterns.
- PDF host and worker constants.
- Route file inventory.
- Metadata export count.
- Robots configuration.
- Absence of a sitemap.
- The 636-node reader navigation graph.

### 13.2 Runtime checks

Runtime scripts verify:

- All 60 static user routes.
- All 636 reader URLs.
- Intentional 404 behavior.
- Invalid chapter behavior.
- `robots.txt`.
- Internal links across 60 crawled pages.
- Required primary navigation destinations.
- Metadata output with and without a configured canonical origin.

### 13.3 Browser checks

Headless Chrome/CDP checks verify:

- 140 navigations across 7 viewport widths and 2 themes.
- Single `h1` and single `main` per page.
- No horizontal overflow.
- No unlabeled controls.
- No undersized interactive targets.
- Text contrast threshold.
- Keyboard mobile menu behavior.
- Focus return after Escape.
- Search filtering.
- Reader previous/next boundary behavior.
- Reduced-motion behavior.
- Reader header and viewer height budgets.
- Browser console cleanliness.

### 13.4 PDF checks

PDF verification probes representative PDF URLs and renders representative readers in a real browser. The final bounded run passed all four PDF probes and all four reader renders.

The host has shown intermittent latency and timeouts in earlier runs, so external PDF reliability remains an operational consideration.

### 13.5 Verified build results

The latest verification recorded:

- TypeScript: pass.
- ESLint: pass with only a non-blocking dependency data freshness notice.
- Diff hygiene: clean.
- Production build: compiled successfully, 66/66 static pages generated.
- Runtime routes: 702 URLs checked, 701 HTTP 200, 1 intentional HTTP 404.
- Internal links: 60 pages crawled, 696 links seen.
- Browser QA: 140 navigations, 0 console warnings, pass.
- Local navigation load p95: 250ms against a 5000ms budget.
- PDF render: final bounded run pass.

No Lighthouse or formal Core Web Vitals audit was performed.

---

## 14. Deployment and configuration

### 14.1 Build commands

```bash
cd frontend
npm install
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

### 14.2 Environment configuration

The only application-level environment variable is:

```text
NEXT_PUBLIC_SITE_URL
```

Behavior:

- If unset, canonical URLs and absolute social image URLs are omitted.
- If set to a valid public HTTP(S) origin, canonical and social metadata are emitted.
- Localhost and loopback origins are intentionally rejected.

This design prevents incorrect SEO metadata from being published without a verified production domain.

### 14.3 Deployment readiness

The application is a standard Next.js frontend and can run on any compatible Node.js hosting environment with outbound access to the external PDF and worker hosts.

Current release status is **CONDITIONAL GO**. Functional QA passes, but deployment should be preceded by:

1. Setting `NEXT_PUBLIC_SITE_URL` to the verified production origin.
2. Remediating or formally accepting known dependency audit findings.
3. Verifying platform-level security headers.
4. Confirming or revising the institutional claim in footer/about copy.
5. Deciding whether invalid reader parameters should return true HTTP 404 responses.
6. Including all intended source files and QA scripts in the repository commit.

---

## 15. Engineering decisions and trade-offs

### 15.1 Static TypeScript content

Using static TypeScript modules keeps the project simple, fast, and easy to validate. It also allows exact compile-time and script-based verification of chapter counts, routes, and PDF templates.

Trade-off: content updates require a code change and redeployment.

### 15.2 External PDF hosting

Chapter PDFs are hosted outside the application. This avoids shipping a large document store in the frontend repository and preserves the original PDF URLs.

Trade-off: the reader depends on external host availability and latency.

### 15.3 Client-only PDF viewer

The PDF viewer is dynamically imported with `ssr: false` because browser-oriented PDF tooling does not need to run during server rendering.

Trade-off: reader content is client-rendered, and invalid chapter states currently return HTTP 200 with an in-app error UI.

### 15.4 Server-first pages

Catalog and discovery pages are server-rendered, while only interactive parts are client components.

Trade-off: interactive behavior is intentionally narrow, which favors performance and predictability over rich client-side state.

### 15.5 Manual QA scripts

The custom QA suite is dependency-free and can run in any Node environment without adding test framework overhead.

Trade-off: scripts are not wired into `package.json`, CI, or a formal test runner yet.

---

## 16. Known constraints and operational considerations

The following items are documented rather than hidden:

- `npm audit` reports known vulnerabilities, including a fixable critical advisory for Next.js and high-severity findings in PDF-viewer dependencies.
- `@react-pdf-viewer/default-layout` and `framer-motion` are declared but unused.
- No production domain is committed, so canonical and absolute social metadata are disabled by default.
- No sitemap is implemented.
- No CI workflow is committed.
- No formal unit/integration test framework is configured.
- No Lighthouse audit has been performed.
- Invalid chapter URLs render a branded soft error with HTTP 200.
- External PDF loading has shown intermittent failures during repeated verification.
- Legacy assets and stale generated path comments remain in the working tree and are suitable for a separate cleanup pass.
- The line “An initiative of PanAfrican State.” remains in interface copy and requires owner confirmation.

These constraints do not prevent the application from functioning, but they are relevant to release governance and production ownership.

---

## 17. Future enhancement opportunities

The current architecture provides a strong base for future work:

- Move subject and chapter data into a CMS or admin-managed content store.
- Self-host or cache PDFs with checksums and monitoring.
- Add a sitemap generated from catalogs and reader URLs.
- Wire QA scripts into CI and add a formal `npm run qa` command.
- Add Lighthouse and Core Web Vitals monitoring.
- Upgrade dependencies and resolve npm audit findings.
- Remove unused declared dependencies after review.
- Add cross-subject search and catalog filters.
- Add reader bookmarks, reading progress, and recently viewed chapters.
- Add user-facing theme selection if product requirements change.
- Introduce true HTTP 404 behavior for invalid chapter routes.
- Populate the four Coming Soon collections with verified content.

---

## 18. Portfolio summary

Pan-African Library is a substantial full-frontend project that combines product design, accessible UI engineering, structured content modeling, and rigorous verification. It demonstrates the ability to:

- Modernize an existing codebase without breaking protected content behavior.
- Build a reusable design system and apply it consistently at scale.
- Model hundreds of educational records with deterministic validation.
- Implement server-first routing with targeted client interactivity.
- Build a focused document-reading experience around an external PDF service.
- Treat accessibility, metadata, error states, and QA as first-class engineering concerns.
- Document decisions and verify outcomes with repeatable tooling.

The application is functionally complete and technically well-instrumented. Its remaining deployment conditions are clear, bounded, and documented, making it suitable for portfolio presentation as a production-oriented frontend modernization project.

---

## 19. Related documentation

For more detailed phase-specific evidence, see:

- `report/06-phase-1-comprehensive-audit.md`
- `report/07-phase-2-global-rebranding.md`
- `report/08-phase-3-design-system.md`
- `report/09-phase-4-application-shell.md`
- `report/10-phase-5-homepage-transformation.md`
- `report/11-phase-6-coming-soon-category-pages.md`
- `report/12-phase-7-high-school-books-transformation.md`
- `report/13-phase-8-pdf-reader-modernization.md`
- `report/14-phase-9-final-polish.md`
- `report/15-phase-10-comprehensive-qa-release-readiness.md`
