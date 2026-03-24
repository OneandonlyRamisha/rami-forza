# Rami Forza — Classical Music Event Agency Website

## Project Overview
Website for a classical music event organizing agency based in Georgia (the country).
Built with **Next.js 16 App Router**, **React 19**, **TypeScript**.

## Design System

### Brand: "Modern Georgian Classicism"
Intersection of European classical music prestige, Georgian cultural heritage, and modern luxury design.

### Color Tokens (defined in globals.css as CSS variables)
| Variable | Hex | Usage |
|---|---|---|
| `--color-georgian-night` | `#1A1410` | Dark backgrounds, navbar, footer |
| `--color-concert-gold` | `#C9A84C` | CTAs, accents, hover states, highlights |
| `--color-parchment` | `#F5F0E8` | Light page backgrounds, card bases |
| `--color-tbilisi-crimson` | `#8B2635` | Accent, category tags |
| `--color-aged-stone` | `#7A6F65` | Body text, secondary elements |
| `--color-velvet-mist` | `#E8E2D9` | Dividers, input borders |
| `--color-caucasus-green` | `#2D4A3E` | Alternate dark sections |
| `--color-gilded-fog` | `#F7F0DC` | Gradient tints |

### Typography
- **Headlines (H1–H3, display):** Cormorant Garamond — CSS var `--font-display`
- **Body/UI:** Inter — CSS var `--font-body`
- **Georgian script:** Noto Sans Georgian — CSS var `--font-georgian`

### Type Scale (CSS vars on `:root`)
| Variable | Size |
|---|---|
| `--text-display` | 5.5rem |
| `--text-hero` | 3.5rem |
| `--text-h1` | 2.75rem |
| `--text-h2` | 2rem |
| `--text-h3` | 1.5rem |
| `--text-h4` | 1.125rem |
| `--text-body-lg` | 1.125rem |
| `--text-body` | 1rem |
| `--text-body-sm` | 0.875rem |
| `--text-micro` | 0.75rem |

### Spacing
- `--page-gutter`: `clamp(1.5rem, 5vw, 8rem)` — horizontal page padding
- `--section-spacing`: `clamp(4rem, 8vw, 8rem)` — vertical section padding
- `--container-max`: `1400px`

## Styling Approach
- **CSS Modules** (`.module.css`) for all component-scoped styles — NO Tailwind
- **`globals.css`** for: design tokens, CSS reset, base typography, utility classes
- **Never use inline styles** unless for dynamic JS-driven values (e.g., transform in animations)
- **Framer Motion** for scroll-triggered animations and page transitions
- **CSS transitions** for simple hover states (not Framer Motion)

## Folder Structure
```
app/
  layout.tsx          # Root layout — fonts, Navbar, Footer
  page.tsx            # Home page
  globals.css         # Design tokens + reset + base styles
  events/[slug]/
  artists/[slug]/
  about/
  services/
  news/[slug]/
  contact/
  tickets/
components/
  layout/
    Navbar.tsx + Navbar.module.css
    Footer.tsx + Footer.module.css
    PageWrapper.tsx + PageWrapper.module.css
    Section.tsx + Section.module.css
  home/
    Hero.tsx + Hero.module.css
    FeaturedEvent.tsx + FeaturedEvent.module.css
    ... (one folder per page's sections)
  events/
  artists/
  ui/                 # Reusable atoms: Button, CategoryTag, SectionHeader, etc.
lib/
  types.ts            # Shared TypeScript interfaces
  utils.ts
```

## Component Conventions
- Every component has its own `.module.css` file in the same directory
- CSS class names use camelCase in module files (`styles.heroTitle`, not `styles['hero-title']`)
- Use `clsx` for conditional class merging if needed
- All images use `next/image`
- All internal links use `next/link`

## Key Packages
- `framer-motion` — animations
- `lucide-react` — icons (line-weight SVGs)
- `next/font/google` — Cormorant Garamond, Inter, Noto Sans Georgian

## Animation Guidelines
- All animations respect `prefers-reduced-motion`
- Scroll reveals: fade-in + `translateY(24px)` → `0`, triggered by Framer Motion `whileInView`
- Stagger children: `80ms` delay per item
- Hover states: CSS transitions, not Framer Motion
- Page transitions: Framer Motion `AnimatePresence`
- Duration: 200–500ms; easing: `ease-out`

## Georgian Cultural Elements
- SVG ornamental dividers (Bolnisi cross / vine scroll) — used sparingly, max 1 per page
- Georgian script rendered with `--font-georgian` class
- Gold references Georgian goldsmithing traditions (Vani gold treasures)
- Crimson references the Georgian flag crosses

## Pages Planned
- `/` — Home (10 sections)
- `/events` — Events listing with filters
- `/events/[slug]` — Event detail
- `/artists` — Artist roster
- `/artists/[slug]` — Artist profile
- `/about` — Agency story + team + timeline
- `/services` — B2B services
- `/news` — Press + articles
- `/news/[slug]` — Article detail
- `/contact` — Inquiry form + FAQ
- `/tickets` — Ticketing hub
