# Design System

Visual direction: Architectural Industrial Premium.
Built on the existing Blackforest identity (logo, brass accent, charcoal, warm off-white), made more precise and technical.

## 1. Brand basis (from the live site)

| Element | Current | Decision |
|---|---|---|
| Logo | Serif "B" and "F" with a pine tree. Horizontal wordmark and monogram, white and black | Keep unchanged. Need a vector original and a dark wordmark for light backgrounds |
| Accent | Brass #B8955A | Keep as the brand accent |
| Dark | #141412 | Keep as primary dark |
| Light | #F4F1EB warm off-white | Keep as primary light surface |
| Body text | #6E6E6E | Replace with a darker steel for better contrast |
| Fonts | Cormorant Garamond, EB Garamond (serif), DM Sans | Replace with Manrope and Inter (see section 3) |
| Corners | 0px (square) | Keep. Square corners suit an architectural, metal-panel look |

The brief suggested forest green. It does not appear in the logo or on the site, so it is not part of the current identity. Recommendation: do not introduce green unless the client asks for it. A single deep green is listed below as an optional token so it can be tested quickly if they do.

## 2. Colour tokens

| Token | Hex | Use |
|---|---|---|
| `ink` | #141412 | Primary dark surface, headings on light, primary text |
| `ink-800` | #1E1F1D | Raised dark surfaces (mega-menu, cards on dark) |
| `ink-700` | #2A2B28 | Borders and dividers on dark |
| `paper` | #F4F1EB | Main light background |
| `paper-200` | #EAE5DB | Alternate light section, input backgrounds |
| `white` | #FFFFFF | Cards and form panels on paper |
| `steel` | #5C5F61 | Body text on light (5.7:1 on paper) |
| `steel-400` | #8E9193 | Captions, meta text on dark |
| `line` | #D6D0C4 | Hairline borders on light |
| `brass` | #B8955A | Accent: fills, rules, icons, focus ring on dark, text on dark (6.6:1 on ink) |
| `brass-700` | #7A5C2C | Accent used as text or link on light (5.5:1 on paper) |
| `brass-200` | #E4D3B4 | Tints, selected states on light |
| `success` | #2F6B4A | Form success |
| `error` | #A3392B | Form errors |
| `forest` (optional) | #1F3A2E | Only if the client wants green. 10.9:1 with paper |

Contrast rules (checked against WCAG 2.2 AA):

- Brass #B8955A on paper is 2.5:1. Never use it for text on light backgrounds. Use `brass-700` instead.
- Brass buttons use `ink` text (6.6:1), not white.
- Body text on paper uses `steel` or `ink`, never the current #6E6E6E at small sizes.

Proportion guide: roughly 60% paper and white, 30% ink, 10% brass. Brass is for emphasis, not large areas.

## 3. Typography

Headings: Manrope (600, 700, 800). Body and UI: Inter (400, 500, 600). Both from Google Fonts, self-hosted in production.

The logo carries the serif heritage. A clean sans for headings gives the technical, industrial feel the brief asks for and avoids competing with the logo.

Type scale (fluid, using `clamp`):

| Token | Size (mobile to desktop) | Line height | Weight | Use |
|---|---|---|---|---|
| `display` | 44 to 88px | 1.0 | 800, tracking -0.03em | Home hero only |
| `h1` | 36 to 64px | 1.05 | 700, tracking -0.025em | Page titles |
| `h2` | 28 to 44px | 1.1 | 700, tracking -0.02em | Section titles |
| `h3` | 20 to 26px | 1.25 | 600 | Card and sub-section titles |
| `eyebrow` | 12 to 13px | 1.2 | 600, uppercase, tracking 0.14em | Section labels, in brass-700 or brass |
| `lead` | 18 to 21px | 1.55 | 400 | Intro paragraphs |
| `body` | 16 to 17px | 1.65 | 400 | Running text, max 68ch |
| `small` | 14px | 1.5 | 400/500 | Meta, captions, form help |
| `spec` | 13 to 14px | 1.4 | 500, tabular numbers | Technical tables and data |

## 4. Layout and spacing

- Base unit 4px. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Max content width 1440px. Text column max 68ch.
- 12-column grid on desktop (gutter 24px), 6 on tablet, 4 on mobile. Side padding 20px mobile, 32px tablet, 48 to 64px desktop.
- Section vertical rhythm: 96 to 160px desktop, 64 to 80px mobile.
- Editorial layouts: asymmetric splits (5/7, 4/8), large images that bleed to the edge, numbered sections.

## 5. Surfaces, borders and cards

- Corners: 0px everywhere except form inputs (2px) for a slightly softer touch. Avatars and icons stay square.
- Borders: 1px `line` on light, 1px `ink-700` on dark. Hairline rules are a key visual motif, used to separate content rather than heavy cards.
- Cards: used sparingly. Prefer image plus text with a top rule. When a card is needed, use white on paper with a 1px border and no shadow.
- Shadows: only for floating layers (mega-menu, sticky CTA, modals). One soft shadow token.
- Texture: a subtle panel-seam line pattern (thin vertical lines like standing seam roofing) can be used at low opacity on dark sections. Use it once or twice, not everywhere.

## 6. Components

| Component | Notes |
|---|---|
| Button, primary | Brass fill, ink text, square, 48px tall, arrow icon that slides on hover |
| Button, secondary | 1px ink border on light (or paper border on dark), transparent fill |
| Button, text link | Underline offset 4px, brass-700 on light, brass on dark |
| Header | Transparent over the home hero, solid paper after scroll. 72px desktop, 64px mobile |
| Mega-menu | Full-width ink-800 panel, category list with thumbnails, featured enquiry panel |
| Mobile menu | Full-screen ink panel, accordion groups, quote button pinned at bottom |
| Category card | Large image, eyebrow number, title, one-line description, manufacturer tags |
| Manufacturer row | Name (text wordmark until logo permission), known-for line, category links |
| Spec table | Zebra-free, hairline rows, tabular numbers, "TBC" badge for unconfirmed values |
| Placeholder badge | Visible label "Content to be confirmed" on any unverified fact |
| Quote form | Multi-step panel, progress bar with step names, file drop zone |
| Sticky quote bar | Appears after the hero on category and manufacturer pages |
| Breadcrumbs | On all inner pages, matching BreadcrumbList schema |
| FAQ accordion | Category pages, matching FAQPage schema |
| Footer | Ink background, white wordmark, four columns, legal row |

## 7. Imagery

Priorities, in order:

1. Client's own project photos (requested, not yet supplied).
2. Manufacturer-supplied imagery, only with permission and only on that manufacturer's page or matching category.
3. Licensed stock (Unsplash for the prototype) showing commercial metal facades, standing seam roofs, panel textures and building details.

Rules:

- No hard-hat stock photos.
- No image may suggest a specific manufacturer's product unless it is that product and we have permission.
- Every external image is logged in `IMAGE_SOURCES.md` with URL, author and licence.
- Treatment: slight desaturation and warm grade so mixed sources feel consistent. Optional duotone (ink and brass) for background textures.
- Alt text describes what is shown, for example "Vertical ribbed metal wall panels on a two-storey commercial building".

## 8. Motion

Framer Motion, with a small set of shared variants.

| Token | Value | Use |
|---|---|---|
| `fast` | 150ms | Hover, focus, button micro-interactions |
| `base` | 300ms | Menus, accordions, form step changes |
| `slow` | 600 to 800ms | Hero reveal, section reveals |
| Easing | cubic-bezier(0.22, 1, 0.36, 1) | Default for all reveals |

Patterns:

- Hero: image scales from 1.06 to 1 with a clip reveal, headline lines rise in with a 60ms stagger.
- Sections fade up 16 to 24px once when 20% visible. No repeat on scroll back.
- Mega-menu: fade plus 8px slide, items stagger 30ms.
- Images on cards: 1.03 scale on hover, caption rule extends.
- Form steps: slide 24px in the direction of travel with a fade.

Limits: no scroll hijacking, no heavy parallax, no animation that delays reading content. With `prefers-reduced-motion`, all movement is replaced by simple opacity changes or removed.

## 9. Accessibility baseline

- WCAG 2.2 AA contrast for all text and UI.
- Visible focus ring: 2px brass outline with 2px offset, on every interactive element.
- Full keyboard support for mega-menu (arrow keys, Escape to close), mobile menu (focus trap) and form steps.
- Labels on every input, errors linked with `aria-describedby`, error summary on submit.
- Skip link to main content.
- Minimum touch target 44 x 44px.
