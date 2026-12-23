# PulseAI Design System Documentation

Visual identity: **Emerald Slate & Warm Alabaster (Light) / Obsidian Pine (Dark)**

Designed for clarity, calm hierarchy, and fast scanning across desktop, tablet, and mobile devices.

---

## 1. Color Tokens (`src/app/globals.css`)

### Light Mode (`:root`)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#F6F7F5` | Page canvas (Warm Alabaster) |
| `--fg` | `#11181C` | Primary body & heading text |
| `--card` | `#FFFFFF` | Cards, panels, modals |
| `--border` | `#E2E6E3` | Subtle dividers & card borders |
| `--border-strong` | `#CDD4CF` | Hover / emphasized borders |
| `--muted` | `#EEF1EE` | Secondary fills, table headers, subtle badges |
| `--muted-fg` | `#52605B` | Secondary labels & metadata |
| `--primary` | `#059669` | Primary brand actions (Deep Forest Emerald) |
| `--primary-hover` | `#047857` | Hover state for primary controls |
| `--secondary` | `#0D9488` | Secondary accent / charts (Slate Teal) |
| `--accent` | `#ECFDF5` | Soft brand tint |

### Dark Mode (`.dark`)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#090D0C` | Page canvas (Obsidian Pine) |
| `--fg` | `#EDF2F0` | Primary text |
| `--card` | `#101614` | Elevated card surfaces |
| `--border` | `#1E2925` | Dividers & card borders |
| `--muted` | `#17201D` | Subtle surfaces |
| `--muted-fg` | `#8FA19A` | Secondary labels |
| `--primary` | `#10B981` | Brand actions (dark-mode contrast tuned) |
| `--secondary` | `#14B8A6` | Secondary chart accent |

### Semantic Colors

- **Success:** Emerald (`#059669` / `#34D399`)
- **Warning:** Amber (`#D97706` / `#FBBF24`)
- **Danger:** Red (`#DC2626` / `#F87171`)

---

## 2. Typography

Loaded via `next/font/google` in `src/app/layout.tsx`:

- **Display / Headings:** `Plus Jakarta Sans` (`letter-spacing: -0.02em`)
- **Body / UI:** `Inter`
- **Numeric / Code / IDs:** `JetBrains Mono`

---

## 3. Spacing, Radii & Elevation

- **Border Radii:**
  - `--radius-sm`: `0.5rem` (badges, small inputs)
  - `--radius-md`: `0.625rem` (buttons, form fields)
  - `--radius-lg`: `0.875rem` (cards)
  - `--radius-xl`: `1.125rem` (modals, preview frames)
- **Elevation:**
  - `--shadow-card`: subtle hairline drop shadow for cards
  - `--shadow-elevated`: modals, popovers, drawers

---

## 4. Reusable Component Catalog (`src/components/ui/`)

| Component | Variants / Features |
| :--- | :--- |
| `Button` | `primary`, `secondary`, `ghost`, `danger`; sizes `sm`, `md`, `lg`, `icon` |
| `Badge` | `default`, `success`, `warning`, `danger`, `indigo` (teal accent), `outline` |
| `Card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` |
| `Input`, `Select`, `Textarea`, `Label` | Consistent height, borders, hover & focus ring tokens |
| `Switch` | Accessible `role="switch"` toggle with keyboard support |
| `Modal` | Accessible `role="dialog"`, backdrop click & `Escape` key close |
| `AppToaster` | Theme-aware Sonner toast notifications |

---

## 5. Responsive Breakpoints & Layout

- **Desktop (`>= 1024px`):** Fixed collapsible sidebar (`240px` expanded / `72px` collapsed), sticky glass topbar, multi-column grids.
- **Tablet (`768px – 1023px`):** Slide-over mobile sidebar drawer, 2-column KPI & project card grids.
- **Mobile (`< 768px`):** Single-column stacked layout, mobile menu drawer, horizontally scrollable data tables, full-width buttons where appropriate.

---

## 6. Accessibility Checklist

- [x] Skip-to-main-content link for keyboard navigation (`src/app/layout.tsx`)
- [x] Global `:focus-visible` outlines (`2px solid var(--primary)`)
- [x] Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`)
- [x] Explicit `aria-label` on icon-only buttons, theme toggles, switches, and modals
- [x] Form error announcements connected visually and cleanly below validated fields
- [x] High-contrast light & dark mode palettes
