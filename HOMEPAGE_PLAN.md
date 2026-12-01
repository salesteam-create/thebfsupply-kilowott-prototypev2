# Homepage Plan (Phase 2)

Architecture, art direction and motion plan for the homepage build. Follows DESIGN_SYSTEM.md and CONVERSION_STRATEGY.md.

## 1. Art direction

**Feeling on first load:** quiet confidence and precision. A contractor should think "these people know exterior systems" within three seconds.

**Archetype:** warm editorial (paper, generous space, big type) with dark immersive bands (ink, brass, metal photography).

**Concept: the construction drawing set.** Contractors live in drawings, specs and submittals. The site borrows that language instead of generic "construction website" tropes:

- **Seam lines.** Thin vertical hairlines, like standing seam roof panels, form a faint background grid on dark sections and frame the hero.
- **Sheet index.** The product category list is styled as a drawing index: sheet numbers (01 to 05), titles and manufacturer columns. On desktop, hovering a row reveals that category's image.
- **Title block footer.** The footer is laid out like a drawing title block: project (Blackforest Supply), sheet, address and revision fields.
- **"To confirm" tags.** Every unverified fact carries a small tag that points to its question number in OPEN_QUESTIONS.md, for example `TBC · Q7`. They are visible during review and easy to strip out later.

## 2. Homepage journey

The brief's order is a good start. Changes: "procurement capabilities" merged into a process section, and the quote form embedded on the page so the homepage converts without a page change.

| # | Section | Job | Primary action |
|---|---|---|---|
| 1 | Hero (dark, full-bleed image) | Say what we supply and who for | Request a quote, browse products, quick category chips |
| 2 | Manufacturer strip | Instant credibility through brand names | Links to manufacturer pages |
| 3 | Distributor explainer | "Manufacturers sell through distributors. We are the distributor." | Read on |
| 4 | Product sheet index | Product discovery | Category pages |
| 5 | Manufacturers | Brand discovery, links brands to categories | Manufacturer pages |
| 6 | Why Blackforest (dark band) | Reasons to enquire | Quote |
| 7 | From drawings to delivery | Explain the process and procurement support | Start a quote |
| 8 | Who we serve | Self-identification | Audience pages |
| 9 | Resources | Technical credibility, AI search | Resources |
| 10 | Quote form | Convert | Submit |
| 11 | Footer (title block) | Contact, navigation | Contact |

Mobile: a sticky bottom "Request a quote" bar appears after the hero and hides when the form is on screen.

## 3. Component tree

```
App (router, providers)
 ├─ SiteLayout
 │   ├─ SkipLink
 │   ├─ Header
 │   │   ├─ Logo
 │   │   ├─ DesktopNav ─ MegaMenu (products | manufacturers)
 │   │   └─ MobileMenu (dialog, focus trap)
 │   ├─ <Outlet/>
 │   ├─ StickyQuoteBar
 │   ├─ Footer (title block)
 │   └─ AnalyticsDebugPanel (?debug=1)
 ├─ HomePage
 │   ├─ Hero
 │   ├─ ManufacturerStrip
 │   ├─ DistributorIntro
 │   ├─ ProductIndex
 │   ├─ ManufacturerGrid
 │   ├─ WhyBlackforest
 │   ├─ ProcessSteps
 │   ├─ AudienceSection
 │   ├─ ResourcesSection
 │   └─ QuoteSection ─ QuoteForm (steps, progress, file drop, confirmation)
 └─ PlannedPage (inner routes until Phase 4: real title, intro, links, quote CTA)
```

UI primitives: `Button`, `Container`, `Eyebrow`, `TbcTag`, `Reveal`, `SeamLines`.

## 4. Data and state

- Content lives in typed files in `src/content/` (`site.ts`, `categories.ts`, `manufacturers.ts`, `audiences.ts`, `resources.ts`). These shapes become the CMS content model later.
- UI state (mobile menu, mega-menu, sticky bar visibility) is local component state. A small Zustand store holds only the quote form prefill, so any CTA on the page can set the category or manufacturer and scroll to the form.
- Form state lives in the QuoteForm component. Validation uses `zod` schemas, one per step.
- Attribution (`src/lib/attribution.ts`) captures first-touch and last-touch data on load. Analytics (`src/lib/analytics.ts`) pushes to `window.dataLayer`.

## 5. Motion choreography

One library: Framer Motion. Easing `[0.16, 1, 0.3, 1]` for reveals.

| Moment | Motion | Duration |
|---|---|---|
| Hero image | Clip reveal from bottom, scale 1.08 to 1 | 1.2s |
| Hero headline | Lines rise from a mask, 80ms stagger | 0.8s |
| Hero seam lines | Draw down from the top, 40ms stagger | 1.0s |
| Section reveals | Fade up 24px, once, at 20% visible | 0.7s |
| Product index hover | Image crossfades and follows the row; row number turns brass | 0.4s |
| Mega-menu | Fade plus 8px drop, items stagger 30ms | 0.25s |
| Form steps | Slide 24px in the direction of travel | 0.35s |
| Buttons | Arrow nudges 4px, background shift | 0.15s |

Reduced motion: no transforms, opacity only, no drawing lines.

## 6. Security and quality

- No `dangerouslySetInnerHTML`. All content renders as text.
- Form input validated with zod. File types and sizes checked on the client (the server must check again).
- Honeypot field in the form.
- Only `transform` and `opacity` are animated.
- Images self-hosted as WebP with fixed aspect ratios (no layout shift). The hero is preloaded; everything else lazy-loads.
