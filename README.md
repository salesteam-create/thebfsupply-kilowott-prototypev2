# Blackforest Supply website prototype

Frontend prototype for the Blackforest Supply website redesign: a lead-generation site for a commercial exterior building systems distributor.

Status: homepage redesigned in the Industrial Precision direction (see DESIGN_SYSTEM.md). Phase 4 inner pages resume next; they are working placeholders until then.

Live preview: https://salesteam-create.github.io/thebfsupply-kilowott-prototypev2/ (deployed by `.github/workflows/deploy-pages.yml` on every push to the working branch)

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and production build
npm run preview    # serve the build on http://localhost:4173
```

Add `?debug=1` to any URL to show the analytics panel (dataLayer events and captured lead source). `?debug=0` hides it. Try `/?utm_source=google&utm_medium=cpc&utm_campaign=test` to see attribution flow into a quote submission.

## What works

- Homepage with hero, product index, manufacturers, process, audiences, resources and an embedded quote form
- Desktop mega-menus (hover, click, keyboard: arrow down, Escape), mobile full-screen menu with focus trap
- Three-step quote form: validation, error summary, file upload UI, draft saved for the session, confirmation screen
- Category and manufacturer CTAs prefill the form; category pages lock the category
- A separate conversion event for each category (`quote_request_metal_wall_panels` and so on), pushed to `window.dataLayer`
- First-touch and last-touch attribution (UTMs, click IDs, referrer, landing page, AI-assistant referrals)
- All routes in SITEMAP.md, with breadcrumbs, per-page titles and a 404 page

## What is not real (by design)

- Nothing is sent or stored. The confirmation screen says so and shows the payload a backend would receive.
- Uploaded files stay in the browser.
- Contact details, response time, service area, manufacturer relationships and the category to manufacturer map are placeholders, shown with "To confirm · Q#" tags that link to OPEN_QUESTIONS.md.
- The site is set to `noindex`. Remove it at launch.

## Planning documents

- [PROJECT_STRATEGY.md](PROJECT_STRATEGY.md): goals, inspection findings, positioning, SEO approach, scope, risks
- [SITEMAP.md](SITEMAP.md): page tree, URLs, navigation, category and manufacturer map, redirect plan
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): colours, type, layout, components, imagery, motion, accessibility
- [CONVERSION_STRATEGY.md](CONVERSION_STRATEGY.md): journeys, CTAs, quote form, attribution and analytics events, backend requirements
- [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md): what needs client confirmation
- [HOMEPAGE_PLAN.md](HOMEPAGE_PLAN.md): homepage art direction, component tree and motion plan
- [IMAGE_SOURCES.md](IMAGE_SOURCES.md): where every image came from

## Stack

React 19, Vite, TypeScript (strict), Tailwind CSS 4, Framer Motion, React Three Fiber (3D hero, lazy loaded), Lucide icons, React Router 7, Zod (form validation), Zustand (quote prefill only). Fonts (Archivo, Inter, JetBrains Mono) are self-hosted in public/fonts.

## Code layout

```
src/
  content/     typed content: categories, manufacturers, site details (future CMS model)
  lib/         attribution, analytics, motion presets, quote CTA hook
  store/       quote prefill store
  components/
    layout/    header, mega-menu, mobile menu, footer, sticky quote bar, debug panel
    home/      homepage sections
    quote/     quote form, fields, file drop, progress, confirmation
    ui/        buttons, reveal, section heading, TBC tag, images, SEO
  pages/       home, placeholder inner pages, request a quote, 404
```
