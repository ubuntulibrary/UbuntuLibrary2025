# 05 — Product Manager Report: UI/UX Structure and Visual System

## Purpose of this report

This is a product-manager-style view of Ubuntu Library based only on what is present in the repository. It documents the current UI/UX structure, the visual system (including colors), and what should be present for the product experience to feel complete.

No Figma file, design tokens file, style guide, screenshots, or product requirements document exists in this workspace. Everything below is inferred from code and config. Where something is a recommendation rather than an observed fact, it is labelled as such.

## 1. Product summary

Ubuntu Library is a web-based digital library for African educational content. The implemented product is a high-school textbook browser:

1. A student lands on the homepage.
2. The student chooses **High School Books**.
3. The student chooses a subject.
4. For most subjects, the student chooses an SSS level.
5. The student sees a list of chapter cards.
6. The student opens a chapter in an embedded PDF reader and can move to the previous or next chapter.

Current content scope:

- 15 high-school subjects.
- 13 subjects have SSS 1, SSS 2, and SSS 3.
- 2 subjects, Civic Education and Further Mathematics, have a single flat chapter list.
- 41 chapter catalogs and 636 generated chapter entries.
- Four other homepage categories are advertised but not implemented: Philosophy, Politics, African Novels, Languages.

Primary user: a secondary-school student or learner looking for textbook material on a specific subject and level.

Primary job-to-be-done: find the right book/chapter quickly and read it without friction on mobile or desktop.

## 2. Current information architecture

```mermaid
flowchart TD
    H[Home /] --> HS[High School /high-school]
    H -. advertised but missing .-> PH[/philosophy]
    H -. advertised but missing .-> PO[/politics]
    H -. advertised but missing .-> NO[/novels]
    H -. advertised but missing .-> LA[/languages]

    HS --> S[Subject /high-school/:subject]
    S --> L[Level /high-school/:subject/sss-N]
    L --> C[Catalog BookList]
    S -. single-level subjects .-> C
    C --> R[Reader /high-school/.../reader/:chapter]
```

### Route inventory

| Route pattern | Purpose | Status |
|---|---|---|
| `/` | Homepage / category launcher | Implemented |
| `/high-school` | Subject directory | Implemented |
| `/high-school/<subject>` | Subject landing page; level picker for 13 subjects, direct catalog for 2 | Implemented |
| `/high-school/<subject>/sss-<n>` | Level-specific chapter catalog | Implemented for 13 subjects |
| `/.../reader/<chapter-number>` | PDF chapter reader | Implemented for all 41 catalogs |
| `/philosophy` | Philosophy category | Linked but missing |
| `/politics` | Politics category | Linked but missing |
| `/novels` | African Novels category | Linked but missing |
| `/languages` | Languages category | Linked but missing |

## 3. Global UI/UX structure

### 3.1 App shell

Defined mainly in `app/layout.tsx`, `app/components/Navbar.tsx`, and `app/components/footer.tsx`.

The shell is:

```text
<html lang="en">
  <body>
    <Navbar />          // fixed; hidden on /reader paths
    <main>
      <div>page content</div>
    </main>
    <Footer />          // hidden on /reader paths
  </body>
</html>
```

Current behavior:

- Page language is `en`.
- Root body uses Geist Sans and Geist Mono CSS variables from `next/font/google`.
- Body utility classes provide `antialiased`, page background, text color, and `min-h-screen`.
- Main content has top padding for the fixed navbar: `pt-8` on mobile, `md:pt-20` on desktop.
- Content wrapper uses `px-6 pt-8`.
- Navbar and Footer are intentionally hidden whenever the path contains `/reader`, giving the PDF viewer a distraction-free layout.

### 3.2 Navigation

`Navbar.tsx` contains the primary navigation links:

| Label | Href | Status |
|---|---|---|
| Home | `/` | Works |
| High School | `/high-school` | Works |
| Philosophy | `/philosophy` | Missing route |
| Politics | `/politics` | Missing route |
| Novels | `/novels` | Missing route |
| Languages | `/languages` | Missing route |

Navbar behavior:

- Fixed to the top, full width, `z-50`.
- White background in light mode, `zinc-900` in dark mode.
- Bottom border and small shadow.
- Logo on the left: `roundLogo.png`, sized `w-8 h-8` on mobile and `w-14 h-14` on desktop.
- Desktop links: horizontal, `gap-6`, `text-sm`, shown from `md` upward.
- Active link: blue, semibold.
- Mobile menu: hamburger icon toggles a stacked menu panel; links close the menu on click.
- Breadcrumb is not part of the global navbar; it appears in the reader header.

### 3.3 Footer

- Simple centered footer text.
- Content: `© <current year> UbuntuLibrary. All rights reserved.`
- Hidden on reader paths.
- Uses small muted text.

Recommendation: add a product name/brand lockup and a small set of useful footer links once pages exist, such as About, Contact, Privacy, and Terms. These do not currently exist.

## 4. Screen-by-screen UI/UX structure

### 4.1 Home page — `/`

Purpose: orient the user and route them into a content category.

Current structure:

```text
Centered hero
  H1: Welcome to Ubuntu Library
  Subtitle: Explore African heritage, education, and world knowledge — all in one place.

Category grid
  - High School Books
  - Philosophy
  - Politics
  - African Novels
  - Languages
```

Visual behavior:

- Hero animates in with opacity and upward motion over `0.6s`.
- Grid is 1 column on mobile, 2 columns from `sm`, 3 columns from `md`.
- Each card has an icon tile, title, and short "Explore ..." line.
- Cards hover with stronger shadow and blue border.

What must be there / acceptance criteria:

- Every advertised category must either have a working destination or be removed from the homepage and navbar.
- Category cards should communicate what the user will find, not only repeat the category name.
- The homepage should keep a single primary action per card to avoid decision overload.

### 4.2 High School page — `/high-school`

Purpose: let the learner choose a subject.

Current structure:

```text
Hero
  H1: High School — Ubuntu Library
  Subtitle about discovering and exploring educational content

Subject grid of 15 cards:
  History, English Literature, Economics, Civic Education, English,
  Further Mathematics, Mathematics, Chemistry, Agricultural Science,
  Physics, Biology, Geography, Government, Accounting, Commerce
```

Each card contains:

- Lucide icon.
- Subject name.
- Text: "Explore <subject> materials".

Visual behavior:

- Same animated hero pattern as home.
- Grid: 1 column mobile, 2 from `sm`, 3 from `md`.
- Cards use white/dark zinc surfaces, thin borders, and hover blue accent.

What must be there / acceptance criteria:

- All subject cards must lead to valid subject pages.
- Icons should remain visually consistent in size and color.
- Subject order should be intentional. Current order appears curated but is not documented.

### 4.3 Subject page — `/high-school/<subject>`

Two patterns exist.

#### Pattern A: subject with levels (13 subjects)

Examples: Economics, Biology, Mathematics.

```text
Hero
  H1: <Subject> — High School
  Subtitle: Choose your class level ...

Levels grid
  SSS 1
  SSS 2
  SSS 3
```

Each level card has the same card treatment as the home/subject grids.

#### Pattern B: single-level subject (2 subjects)

Civic Education and Further Mathematics skip the level picker and render the catalog directly.

```text
BookList header
  Explore <Subject> Resources
  Subject description

Chapter grid
  Chapter 1 ... Chapter N
```

What must be there / acceptance criteria:

- A subject page must clearly state the subject name.
- It must provide a path back to High School.
- If levels exist, all available levels must be visible.
- The reason for no SSS split on Civic Education and Further Mathematics should be documented; from the UI it looks inconsistent.

### 4.4 Catalog page — `BookList`

Purpose: show all chapter resources for a subject/level.

Current structure:

```text
Header
  Explore <linked subject/level> Resources
  Optional description

Chapter card grid
  Card:
    Book icon
    "<Subject> [for SSS N] — Chapter X"
    "Read Now →"
```

Behavior:

- Header animates in over `0.5s`.
- Grid fades in with `0.2s` delay.
- Book cards scale to `1.02` on hover.
- Each card links to `/reader/<chapter-number>`.
- Reader links are numeric, not slugs.
- The subject link is derived from `basePath` by removing the last two path segments.

What must be there / acceptance criteria:

- Every catalog must have a subject/level title and a short description.
- Every chapter card must have a human-readable title and a clear action.
- The "Read Now" destination must match the chapter shown.
- The subject/level breadcrumb link above the grid must resolve correctly.
- Empty catalogs should show an intentional empty state. None currently exist.

### 4.5 Reader page — `/.../reader/<chapter>`

Purpose: read a chapter PDF with minimal distraction.

Current structure:

```text
Reader shell (full-height, gray surface)
  Sticky header
    Left: Breadcrumb
    Center: Book/chapter title
    Right: Previous / Next arrow buttons

  Main viewer area
    PDF Viewer with loading spinner
```

Behavior:

- Uses `ReaderClient` dynamically with server rendering disabled.
- Global Navbar and Footer are hidden because the path contains `/reader`.
- Reader layout cancels root padding with `-mx-6`.
- Reader title is derived from the PDF filename by decoding URL, taking the last path segment, and removing `.pdf`.
- Previous/next URLs are calculated from chapter array position.
- Invalid chapter numbers display `Invalid chapter`.
- Missing file prop displays `No book selected`.
- PDF loading uses a custom spinner.

What must be there / acceptance criteria:

- Correct PDF for the selected chapter.
- Working previous/next controls with correct boundary behavior.
- Breadcrumb that allows users to leave the reader.
- Visible loading, empty, invalid, and PDF-failure states.
- Reader should not show the global navigation or footer.
- PDF failure is currently not designed; this is a required state before the experience can be considered complete.

### 4.6 Breadcrumb

Purpose: show where the user is inside the catalog hierarchy and provide an escape path.

Current behavior:

- Desktop: Home icon + "Ubuntu Library", then every path segment up to `reader`.
- Mobile: only the last breadcrumb.
- Labels are formatted from URL slugs: hyphens become spaces and words are title-cased.
- Reader path segments after `reader` are excluded.

What must be there / acceptance criteria:

- Breadcrumb should never include the numeric chapter or `reader`.
- It should always include a route back to the homepage on desktop.
- Mobile should include a usable back path; currently it shows only one crumb, which may be insufficient.

## 5. Visual system and color

### 5.1 Design system status

There is no named design system. The visual language is expressed through Tailwind utility classes and a small amount of global CSS.

Global tokens in `app/globals.css`:

| Token | Light | Dark | Use |
|---|---:|---:|---|
| `--background` | `#ffffff` | `#0a0a0a` | CSS body background fallback |
| `--foreground` | `#171717` | `#ededed` | CSS body text fallback |
| `--font-sans` | `var(--font-geist-sans)` | same | Sans font hook |
| `--font-mono` | `var(--font-geist-mono)` | same | Mono font hook |

Tailwind colors are otherwise the default palette; no custom color scale is configured.

Note: the root body also applies `bg-zinc-50 dark:bg-black` while `globals.css` sets `body` background from CSS variables. Both systems are present. The utility classes appear intended to control the actual shell background; the CSS variables act as a fallback and should be reconciled.

### 5.2 Color roles

#### Primary / action color: blue

| Tailwind token | Approx. hex | Current use |
|---|---:|---|
| `blue-50` | `#eff6ff` | Light-mode icon tile background |
| `blue-300` | `#93c5fd` | Dark-mode hover text in breadcrumb |
| `blue-400` | `#60a5fa` | Dark-mode primary link/heading text |
| `blue-500` | `#3b82f6` | Hover borders and loading spinner top |
| `blue-600` | `#2563eb` | Primary links, card titles on hover, icons |
| `blue-950` | `#172554` | Dark-mode icon tile background |

Product rule: blue is the only accent color. It means "interactive", "active", or "brand emphasis". Do not use blue for static decorative blocks unless it is part of the icon tile pattern.

#### Neutral surfaces and text: zinc

| Tailwind token | Approx. hex | Current use |
|---|---:|---|
| `zinc-50` | `#fafafa` | Root light page background |
| `zinc-200` | `#e4e4e7` | Card and navbar borders in light mode |
| `zinc-500` | `#71717a` | Muted helper text, footer |
| `zinc-600` | `#52525b` | Hero subtitle text |
| `zinc-700` | `#3f3f46` | Navbar inactive links in light mode |
| `zinc-800` | `#27272a` | Main body text |
| `zinc-900` | `#18181b` | Dark cards and dark navbar surface |
| `zinc-100` | `#f4f4f5` | Dark-mode primary body text |
| `zinc-300` | `#d4d4d8` | Dark-mode navbar inactive links |
| `zinc-400` | `#a1a1aa` | Dark-mode muted text/footer |
| `black` | `#000000` | Root dark background |
| `white` | `#ffffff` | Light card and navbar surfaces |

#### Reader neutrals: gray

| Tailwind token | Approx. hex | Current use |
|---|---:|---|
| `gray-50` | `#f9fafb` | Reader light background/header |
| `gray-100` | `#f3f4f6` | Reader button hover in light mode |
| `gray-200` | `#e5e7eb` | Reader borders/buttons |
| `gray-300` | `#d1d5db` | Reader button hover |
| `gray-400` | `#9ca3af` | Breadcrumb separators |
| `gray-600` | `#4b5563` | Invalid/no-book message text |
| `gray-700` | `#374151` | Reader buttons in dark mode |
| `gray-900` | `#111827` | Reader dark background/header |

#### Missing semantic colors

There are no dedicated success, warning, error, or info colors. Current error messages use gray text. Recommendation: define semantic colors before adding forms, downloads, authentication, or critical PDF failures.

### 5.3 Dark mode

- Dark mode is driven by Tailwind `dark:` variants and a `prefers-color-scheme` media query in `globals.css`.
- There is no in-app dark mode toggle.
- Dark surfaces replace white/zinc-light cards with `zinc-900` or `gray-900`.
- Blue shifts from `blue-600` to `blue-400` for readability.
- Borders shift from `zinc-200`/`gray-200` to `zinc-800`/`gray-700`.

Product rule: every new UI element needs both light and dark treatment.

### 5.4 Typography

| Role | Current styling |
|---|---|
| Display / hero | `text-2xl md:text-6xl font-bold tracking-tight` on home and high-school; subject hero uses `text-2xl md:text-6xl`; catalog hero uses `text-2xl md:text-5xl` |
| Section/card title | `text-lg font-semibold` |
| Body/subtitle | `text-sm md:text-xl` in hero areas |
| Small text | `text-sm` for card descriptions, footer, reader links |
| Reader title | `text-lg font-semibold truncate max-w-[40%]` |
| Font family | Geist Sans via `font-sans`; Geist Mono is loaded but not visibly used |
| Anti-aliasing | `antialiased` on body |

Product rule: keep one hero style per page tier. Current hero sizes are mostly consistent but should be documented as tokens.

### 5.5 Spacing and layout

Common values:

| Value | Current use |
|---|---|
| `gap-6` | Grids and icon/text spacing |
| `p-6` | Card padding |
| `p-3` | Icon tile padding |
| `px-6 pt-8` | Main content wrapper |
| `pt-8` / `md:pt-20` | Main top padding for fixed navbar |
| `mb-10` | Hero bottom spacing |
| `p-4` | Reader header padding |
| `max-w-xl` | Hero subtitle |
| `max-w-4xl` | Subject level grid |
| `max-w-6xl` | Catalog grid and navbar container |
| `max-w-240` | High-school subject grid |

Grid behavior:

- Home: 1 / 2 / 3 columns at base / `sm` / `md`.
- High school: base / `sm` / `md`.
- Subject levels: base / `sm` / `md`.
- Catalog: base / `sm` / `lg`.

### 5.6 Shape, depth, and motion

| Element | Style |
|---|---|
| Cards | `rounded-2xl`, `border`, `shadow-sm`, hover `shadow-md`, blue hover border |
| Icon tiles | `rounded-xl`, light blue background in light mode, dark blue background in dark mode |
| Buttons / reader nav | `rounded`, neutral background, hover shade change |
| Spinner | `rounded-full` with blue top border |
| Hero animation | Framer Motion opacity `0 -> 1`, y `20 -> 0`, duration `0.5-0.6s` |
| Grid reveal | Framer Motion opacity/scale or opacity only, often delayed `0.2-0.3s` |
| Book card hover | `whileHover={{ scale: 1.02 }}` |

Product rule: motion should remain subtle and non-blocking. Current motion is decorative only.

### 5.7 Icons and imagery

- Icons come from `lucide-react`.
- Logo in navbar: `/images/roundLogo.png`.
- Other public images/SVGs exist but are unused in the UI.
- Reader title includes an emoji book glyph; this is the only emoji-like visual element.
- No empty-state illustrations or error illustrations exist.

Recommendation: choose either Lucide-only iconography or occasional emoji; mixing them is acceptable today but should be intentional.

## 6. Interaction and state requirements

### Currently implemented states

| Area | State | Behavior |
|---|---|---|
| Navbar | Default desktop | Horizontal links |
| Navbar | Mobile menu | Hamburger opens stacked links; click closes |
| Navbar | Active route | Link turns blue and semibold |
| Cards | Hover | Shadow/border/color changes; book cards scale slightly |
| Reader | Loading | Spinner |
| Reader | Empty file | "No book selected" |
| Reader | Invalid chapter | "Invalid chapter" |
| Reader | First/last chapter | Previous/next hidden at boundary |

### Missing or weak states

These are needed for a complete product experience:

- PDF load failure message with retry.
- Slow-network/offline messaging.
- Empty catalog state.
- 404/not-found page for invalid routes.
- Skeleton or placeholder state for catalog lists if data becomes dynamic.
- Focus-visible styles for keyboard users.
- Visible active state for reader prev/next buttons.
- Accessible names for icon-only mobile menu button.
- Confirmation of link destinations for missing category pages.

### Accessibility notes

Observed:

- `html lang="en"` is set.
- Reader prev/next links have `aria-label`.
- Logo image has alt text: "Ubuntu Library".

Not observed / needed:

- No skip-to-content link.
- No focus-visible ring strategy.
- Mobile menu button has no accessible label.
- Color contrast should be checked for muted gray text, especially dark-mode secondary text.
- Breadcrumb mobile mode may not provide enough context.

## 7. Content requirements

### Global content

| Location | Required content |
|---|---|
| Browser metadata | Title: "Ubuntu Library"; description: "A digital library for African knowledge and learning" |
| Navbar | Brand/logo plus primary category links |
| Footer | Copyright line with dynamic year |
| Home | Welcome headline, product intro, category cards |
| High school | Subject directory heading, intro copy, subject cards |
| Subject | Subject name, return-to-high-school link, level or catalog content |
| Catalog | Subject/level title, description, chapter list |
| Reader | Breadcrumb, chapter title, PDF, prev/next navigation |

### Chapter content pattern

Current generated chapter model:

```ts
{
  title: "<Subject> [for SSS N] — Chapter X",
  file: "<PDF host>/<SubjectFolder>/[SSS N]/Chapter X.pdf"
}
```

Product implications:

- Chapter numbers are the only stable identity in URLs.
- Titles are generated, not editorial.
- There is no chapter summary, duration, difficulty, author, or tag.
- Adding those fields would require changing all 41 chapter files or introducing a shared catalog model.

## 8. What is needed for product completeness

### Must-have before calling the current experience complete

1. Resolve the four dead navigation destinations.
2. Confirm ownership and stability of the PDF host.
3. Add a PDF failure/empty/error experience beyond the loading spinner.
4. Add a 404 route.
5. Add basic keyboard accessibility and focus styles.
6. Decide whether Civic Education and Further Mathematics should have SSS levels.
7. Confirm whether the advertised non-high-school categories are in scope.

### Should-have for quality and scale

1. Introduce shared design tokens for colors, spacing, and typography.
2. Reconcile the CSS body variables with Tailwind body utility classes.
3. Add semantic status colors.
4. Replace duplicated route code with a catalog config/data layer.
5. Add tests for catalog generation, route rendering, and reader navigation boundaries.
6. Add lightweight analytics to understand which subjects/chapters are opened and where readers abandon.
7. Add deployment configuration or documentation so UI behavior is reproducible across environments.

### Nice-to-have future UX

- Search across subjects/chapters.
- Recently read chapters.
- Bookmarks/favorites.
- Download/offline support.
- PDF fullscreen/full-layout controls using the already-declared but unused `@react-pdf-viewer/default-layout`.
- About/Contact/Privacy pages linked from footer.
- Content editorial metadata and cover thumbnails.

## 9. PM acceptance checklist

A change should be considered UI/UX-complete when:

- The screen works at mobile, tablet, and desktop widths.
- It has light and dark modes.
- All links resolve to real routes or are clearly disabled.
- Primary actions are visually distinct with blue accent treatment.
- Hover, active, and focus states exist.
- Loading and failure states are defined.
- Text remains readable against the surface color.
- Icons are consistent and have accessible labels where needed.
- The reader remains distraction-free.
- No new duplicated one-off visual pattern is introduced without checking shared components first.

## 10. Open decisions for the owner

1. Should Philosophy, Politics, African Novels, and Languages be built, removed, or hidden behind "Coming soon"?
2. Should Civic Education and Further Mathematics be restructured into SSS 1/2/3?
3. Is the current blue/zinc/gray palette approved as the official brand system?
4. Should there be a dark mode toggle, or is OS-level dark mode sufficient?
5. Should the PDF reader use the default layout/plugin toolbar that is already installed but unused?
6. What should happen when a PDF is missing or fails to load?
7. Should accessibility and analytics be treated as launch requirements?
