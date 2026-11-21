# Pan-African Library Design System

Phase 3 established the shared token, typography, theme, layout, and component foundation for the frontend. This document is the single source of truth for how future phases should consume the design system.

## Consuming the system

Import reusable components from the UI barrel:

```tsx
import {
  AcademicCard,
  BrandLogo,
  Button,
  EmptyState,
  ErrorState,
  PageContainer,
  SectionContainer,
  SectionHeading,
  StatusBadge,
} from "@/app/components/ui";
```

Prefer semantic Tailwind utilities in new code:

```tsx
<div className="rounded-card border border-line bg-card p-[var(--space-card)] shadow-card">
  <h2 className="type-h2 text-ink">Academic title</h2>
  <p className="type-body text-ink-secondary">Supporting text.</p>
</div>
```

Do not hardcode brand hex values in components. Use the semantic tokens below. Raw palette tokens are available for deliberate decorative accents only.

## Brand palette

Implemented as Tailwind color tokens in `frontend/app/globals.css`.

| Token | Utility prefix | Hex | Intended use |
|---|---|---|---|
| Heritage Green | `heritage-green` | `#07552E` | Primary branding and actions |
| Deep Green | `deep-green` | `#042C07` | Hover and dark-green surfaces |
| Soft Green | `soft-green` | `#E8F3EC` | Selected and subtle surfaces |
| Academic Gold | `academic-gold` | `#E5B522` | Decorative accents and rules |
| Gold Text | `gold-text` | `#7F6510` | Accessible gold-colored text on light surfaces |
| Soft Gold | `soft-gold` | `#FFF6D6` | Subtle highlighted surfaces |
| Pan-African Red | `pan-african-red` | `#C91F2D` | Selective cultural accents |
| Soft Red | `soft-red` | `#FCE9EB` | Error and selective accent surfaces |
| Charcoal | `charcoal` | `#191919` | Strong text |
| Ivory | `ivory` | `#F8F5EB` | Primary light background |
| White | `white` | `#FFFFFF` | Cards and reading surfaces |

Do not use `text-academic-gold` as normal text on white or ivory. Use `text-gold-text` on light surfaces and `text-gold` only where the dark-theme contrast is appropriate.

## Semantic tokens and theme mapping

Semantic colors are exposed as Tailwind utilities such as `bg-page`, `text-ink`, `border-line`, and `bg-primary`. Their values are CSS custom properties defined in `:root` and overridden under `@media (prefers-color-scheme: dark)`.

| Semantic utility | Light value | Dark value | Role |
|---|---|---|---|
| `page` | `#F8F5EB` | `#0C1711` | Page background |
| `card` | `#FFFFFF` | `#14251B` | Cards and reading surfaces |
| `raised` | `#FFFFFF` | `#1B3123` | Raised surfaces |
| `subtle` | `#F1EDE1` | `#1B3123` | Subtle surfaces |
| `sunken` | `#F1EDE1` | `#0A130D` | Sunken surfaces |
| `ink` | `#2B2B2B` | `#F8F5EB` | Primary text |
| `ink-secondary` | `#5C665F` | `#B8C3B9` | Secondary text |
| `ink-muted` | `#6F776F` | `#8FA395` | Muted text and captions |
| `line` | `#D8D2C2` | `#2E4A38` | Default borders |
| `line-strong` | `#A9A08B` | `#47684F` | Strong borders |
| `primary` | `#07552E` | `#6FCF97` | Primary actions |
| `primary-hover` | `#042C07` | `#8EE0AE` | Primary hover |
| `primary-active` | `#042C07` | `#B2ECC8` | Primary active |
| `on-primary` | `#FFFFFF` | `#0C1711` | Text on primary |
| `secondary` | `#E8F3EC` | `#1B3123` | Secondary actions |
| `secondary-hover` | `#D8EADF` | `#254331` | Secondary hover |
| `on-secondary` | `#07552E` | `#F8F5EB` | Text on secondary |
| `focus` | `#07552E` | `#6FCF97` | Keyboard focus |
| `disabled` | `#E5E1D5` | `#233A2A` | Disabled surfaces |
| `on-disabled` | `#6F776F` | `#8FA395` | Disabled text |
| `gold-text` | `#7F6510` | `#F0D37A` | Accessible accent text |
| `gold-surface` | `#FFF6D6` | `#322A11` | Highlight surfaces |
| `red-text` | `#A31624` | `#FFA3A3` | Error text |
| `red-surface` | `#FCE9EB` | `#3A1A1D` | Error surface |
| `success-text` | `#14603A` | `#8EE0AE` | Success text |
| `success-surface` | `#E6F4EB` | `#123025` | Success surface |
| `warning-text` | `#6B540E` | `#F0D37A` | Warning text |
| `warning-surface` | `#FFF6D6` | `#322A11` | Warning surface |
| `info-text` | `#174866` | `#9BD3F2` | Informational text |
| `info-surface` | `#EAF3F8` | `#122C3A` | Informational surface |

The application follows the system preference by default. No user-facing theme toggle was added in Phase 3.

## Typography

Configured with `next/font/google` in `frontend/app/layout.tsx`:

- **Inter** exposes `--font-inter` and powers `font-sans`, body text, navigation, buttons, cards, and general UI.
- **Source Serif 4** exposes `--font-source-serif-4` and powers `font-serif`, display headings, and global heading elements.
- Both load `latin` and `latin-ext` subsets with `display: "swap"` and system fallbacks for wider Unicode compatibility.

Use these shared classes for consistent scale:

| Class | Role | Mobile | Desktop equivalent |
|---|---|---|---|
| `type-hero` | Hero heading | 34–40px | up to 64px |
| `type-h1` | Page heading | 28px | up to 48px |
| `type-h2` | Section heading | 22px | up to 32px |
| `type-card` | Card heading | 18px | 20px |
| `type-body` | Body text | 16px | 16px |
| `type-secondary` | Secondary text | 14px | 14–15px |
| `type-nav` | Navigation and buttons | 15px | 15px |
| `type-caption` | Captions and metadata | 13px | 13px |

## Layout tokens and rules

CSS custom properties in `:root`:

| Variable | Value | Use |
|---|---|---|
| `--layout-page` | `1280px` | Standard page width |
| `--layout-reading` | `720px` | Long-form reading width |
| `--layout-catalog` | `1152px` | Catalog and card-grid width |
| `--layout-wide` | `1440px` | Rare wide layouts |
| `--space-section-mobile` | `2.75rem` | Mobile section spacing |
| `--space-section-desktop` | `5rem` | Desktop section spacing |
| `--space-card` | `1.5rem` | Default card padding |
| `--space-grid` | `1.25rem` | Default grid gap |

Rules:

- Mobile horizontal padding is 20px; desktop is 32px.
- Cards use 24px padding and 16px corner radius by default.
- Grid gaps should be 16–24px.
- Use `PageContainer` variants `page`, `reading`, `catalog`, and `wide` instead of repeating max-width styles.
- Use `SectionContainer` for consistent vertical section rhythm.

## Reusable components

| Component | Purpose | Key props |
|---|---|---|
| `BrandLogo` | Official logo with preserved aspect ratio and accessible alt text | `size`, `className`, `priority` |
| `PageContainer` | Centered responsive width wrapper | `variant`, `className`, standard div props |
| `SectionContainer` | Semantic section with controlled vertical spacing | `spacing`, `className`, standard section props |
| `SectionHeading` | Academic heading with optional eyebrow, description, and gold rule | `eyebrow`, `title`, `description`, `accent`, `level`, `align` |
| `Button` | Accessible button or link with shared states | `variant`, `size`, `loading`, `href` or native button props |
| `AcademicCard` | Flexible surface foundation | `variant`, `className`, standard div props |
| `StatusBadge` | Text-plus-color status indicator | `variant`, `children` |
| `EmptyState` | Reusable empty-content presentation | `icon`, `title`, `description`, `action` |
| `ErrorState` | Reusable recoverable-error presentation | `title`, `description`, `onRetry`, `homeHref` |
| `ComingSoonPage` | Presentational placeholder for future categories | `title`, `description`, `icon`, `backHref` |

`ComingSoonPage` does not create `/philosophy`, `/politics`, `/novels`, or `/languages`. Those routes remain future work.

## Accessibility guidance

- Global `:focus-visible` outlines use the semantic `focus` token with a 3px outline and 3px offset.
- Button targets use at least 36px height for small controls and 44px for standard controls.
- `StatusBadge` always includes text; color is never the only status signal.
- `EmptyState` uses `role="status"`; `ErrorState` uses `role="alert"`.
- Decorative icons and rules are `aria-hidden="true"`.
- Prefer semantic headings through `SectionHeading` and native links/buttons through `Button`.
- Maintain sufficient contrast by using the semantic text tokens rather than raw brand colors.

## Motion conventions

- Hover and focus transitions use `duration-fast` (150ms) or `duration-base` (200ms).
- Larger layout transitions use `duration-slow` (300ms).
- Shared easing is exposed as `ease-academic`.
- Card interactions avoid zoom or bounce; use border, surface, and shadow changes.
- A global `prefers-reduced-motion: reduce` rule neutralizes animation and transition durations.

## Future phase guidance

Phase 4 should integrate these tokens into the existing shell: navbar, footer, breadcrumbs, and root layout spacing. Do not change route behavior while doing so.

Phase 5 and later should replace legacy `blue-*`, `zinc-*`, and `gray-*` classes page by page using the semantic utilities above. Avoid partial theme migrations that leave low-contrast combinations.

If a manual light/dark toggle is approved later, use a class-based dark variant with a small pre-hydration script that sets the class before React mounts. Keep the current system-preference behavior as the default and avoid storing theme state in React during initial render.

The PDF reader should be migrated last. Preserve PDF URLs, chapter numbering, previous/next calculations, and loading behavior while applying tokens only to surrounding controls.
