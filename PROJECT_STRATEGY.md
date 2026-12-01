# Project Strategy

Black Forest Supply website redesign and frontend prototype
Phase 1 output, 1 December 2026

## 1. What we are building

A lead-generation website for a distributor of commercial exterior building systems. The site must:

1. Rank for product and manufacturer searches contractors already make.
2. Explain what Black Forest Supply supplies, by category and by manufacturer.
3. Turn those visits into qualified, category-specific quote requests.
4. Record where every enquiry came from (page, category, channel, campaign).

Business goal from the brief: 50% of business from outside the parent company within 6 to 12 months. The website is one lever for that goal. Its job is qualified quote requests, not traffic volume.

This is not an ecommerce site. No SKU pages, carts, checkout, payments or ordering.

## 2. What Phase 1 inspection found

Sources reviewed:

- Live site thebfsupply.com (all 6 pages in its sitemap)
- Blackforest Supply SEO Audit, November 2026 (Google Slides)
- Blackforest Supply Proposal, November 2026 (Google Slides)
- Logo and image assets on the Wix CDN
- This repository (empty at start, no existing code or tooling)

### Finding 1: the current site describes a different business

The live site positions Blackforest as a "Specialty Infrastructure Partner" for "mission-critical construction". It leads with data centers, operational jobsite support, prefabrication and high-end interiors. It does not mention metal wall panels, insulated panels, metal roofing, snow guards or any manufacturer.

The brief positions the business as a distributor of commercial exterior building systems for ATAS, Central States, S-5! and others.

These two positions need to be reconciled with the client before we write final copy. The prototype will follow the brief (exterior systems distributor), and keep a light, clearly marked "other capabilities" placeholder until the client confirms what to do with the data center, interiors and operational support content. See OPEN_QUESTIONS.md, Q1.

### Finding 2: "Sentria" is probably CENTRIA

No building-products manufacturer called Sentria could be found. CENTRIA (a Nucor company) is a major insulated and architectural metal panel manufacturer, which fits the categories in the brief. The prototype will label this manufacturer "CENTRIA (to be confirmed)" and will not publish a manufacturer page with claims until confirmed. See Q2.

### Finding 3: the real brand colours are not green

The logo is monochrome: a serif "B" and "F" with a pine tree between them, supplied in white and black. The site's actual palette is:

| Role | Hex |
|---|---|
| Accent (brass/gold) | #B8955A |
| Dark surface | #141412 |
| Light surface (warm off-white) | #F4F1EB |
| Body text | #6E6E6E |

There is no forest green anywhere in the current identity. The brief's suggested green palette is a reasonable idea given the name, but adopting it would be a rebrand, not an elevation. Recommendation: build on charcoal, warm off-white and brass, add steel greys, and only introduce green if the client asks for it. Details in DESIGN_SYSTEM.md.

### Finding 4: brand name spelling is inconsistent

The logo, site title and footer use "Blackforest Supply" (one word). The brief uses "Black Forest Supply" (two words). Search engines and AI assistants build an entity from consistent naming. We need one canonical form for titles, schema markup and directory listings. The prototype uses "Blackforest Supply" to match the logo until confirmed. See Q3.

### Finding 5: category list differs between the brief and the proposal

| Brief (this prototype) | Proposal sent to client |
|---|---|
| Metal Wall Panels | Metal wall panels, including insulated (5,300/mo) |
| Insulated Metal Panels | (combined with wall panels above) |
| Metal Roofing Systems | Metal roof panels and standing seam (12,100/mo) |
| Snow Guards and Snow Retention | Snow retention and roof attachments (3,350/mo) |
| Metal Building Supplies | Optional extra |
| Not included | Architectural, composite and rainscreen panels (4,670/mo) |
| Not included | Louvers, sunshades and screening (790/mo) |
| Not included | Soffits and trim (880/mo) |

The prototype follows the brief's five categories. The category template will be reusable, so adding rainscreen, louvers or soffits later is a content task, not a build task. Note that the existing site already lists rainscreen, louvers, soffits and composite panels, so those may be real product lines. See Q4.

Splitting wall panels and insulated panels (as the brief does) is the better SEO choice: they are separate searches (2,900 and 2,400/mo) with different buyer intent and different products.

### Finding 6: the proposal promises a client-editable CMS

The proposal says the site will be "editable by you, with a handover". A React and Vite prototype is not a CMS. That is fine for the prototype, but the production platform decision needs to be made before Phase 4 ends. See Q10 and section 6 below.

### Finding 7: current SEO value is low, so restructuring carries little risk

| Metric (Semrush, Nov 2026) | Value |
|---|---|
| Organic keywords | 6 (none about products) |
| Estimated organic visits | 0/mo |
| Authority score | 2 |
| Referring domains | 2,233 |
| Indexed pages | 6 |

There is almost no ranking value to protect. The one thing to handle carefully is the backlink profile: 2,233 referring domains with authority 2 suggests low-quality links. We should check which URLs those links point to before finalising redirects, and review them for clean-up. The full URL inventory and redirect map is in SITEMAP.md.

### Finding 8: existing content worth keeping

The current copy is generic, but a few ideas are worth carrying forward if they are still true:

- "We hold inventory and plan ahead so your schedule doesn't slip." (Needs confirming: does the business hold stock, and of what?)
- "We partner with your team from pre-construction through closeout."
- "Technical guidance, coordination support, and problem-solving built in."
- Procurement support and reducing schedule risk.

These support the "why buy through us" story. They will be used as placeholders marked for confirmation, not as confirmed claims.

The Columbus, Ohio address in the current page title (1650 Watermark Dr, Columbus, OH 43215) is the only location data found. It needs confirming as a public business address before use in schema or contact pages.

## 3. Positioning (draft, for client confirmation)

Working positioning line:

> A specialist distributor of commercial metal wall, roof and snow retention systems. We help contractors specify, source and schedule exterior systems from leading manufacturers.

Why a contractor should enquire (to be validated with the client):

1. Access to manufacturers that only sell through distributors.
2. Help choosing the right system for the project.
3. Pricing and lead times for a specific job, not a catalog.
4. Support from bid to delivery.

All four are placeholders until the client confirms what they actually provide.

## 4. SEO approach

Dedicated landing pages for each product and manufacturer search intent, built from the audit's keyword list.

| Page | Primary keyword | US/mo | KD |
|---|---|---:|---:|
| Metal Wall Panels | metal wall panels | 2,900 | 15 |
| Insulated Metal Panels | insulated metal panels | 2,400 | 15 |
| Snow Guards and Snow Retention | metal roof snow guards | 2,400 | 16 |
| Metal Building Supplies | metal building supply | 2,400 | 32 |
| ATAS International | atas international, atas metal panels | 880 + 260 | 34, 11 |
| Metal Roofing Systems | commercial roofing supply (and roof panel terms) | 590 | 62 |
| Central States | central states metal roofing | 480 | 14 |
| S-5! | s-5 snow guards, s5 clamps | 320 + 260 | 21, 20 |

Search volumes are opportunity estimates from the audit, not forecasts. The audit's range of 1,300 to 3,900 visits a month assumes top 3 rankings, which is not guaranteed.

Technical SEO requirements for the build:

- One H1 per page, logical H2/H3 structure, semantic landmarks.
- Unique title and meta description per route.
- Clean, lowercase, hyphenated URLs (see SITEMAP.md).
- Structured data: Organization/LocalBusiness (once address confirmed), BreadcrumbList, FAQPage on category pages, WebPage. No Product schema with prices, since we do not publish prices.
- Internal linking: category to manufacturer, manufacturer to category, related categories, resources.
- Descriptive alt text on every content image.
- Content that answers contractor questions in plain language (applications, profiles, gauges, finishes, lead times) to support AI search answers.

Important technical risk: a plain React and Vite single-page app renders content in the browser. Google can usually index it, but slower and less reliably, and many AI crawlers do not run JavaScript. The prototype is fine as an SPA for review. Production must be prerendered or statically generated (for example vite-react-ssg, Astro, or Next.js static export), or built on a CMS that outputs HTML. This is the most important technical decision after the prototype.

## 5. Scope of this prototype

In scope:

- All routes in SITEMAP.md, working navigation, mega-menu, mobile menu.
- Reusable category, manufacturer and audience page templates.
- Multi-step, category-aware quote form with validation, file upload UI and confirmation state.
- Frontend attribution capture (UTMs, referrer, landing page, click IDs) and a dataLayer event layer ready for GTM.
- Per-route titles, meta descriptions and structured data.
- Responsive layouts, keyboard access, reduced-motion support.

Out of scope (documented for backend and integration):

- Storing, emailing or sending form submissions anywhere.
- File storage for uploads.
- CRM integration, GA4 property, GTM container, Search Console.
- CMS, hosting, redirects on the live domain.
- Cookie consent management (needed in production if GA4 and Ads are used).

The prototype will never claim a submission was sent. The confirmation screen will say it is a prototype and show the captured data.

## 6. Technical stack

React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React, React Router. react-helmet-async (or equivalent) for per-route head tags.

Structure (planned):

```
src/
  components/   layout, navigation, ui primitives, sections, forms
  content/      categories.ts, manufacturers.ts, audiences.ts, site.ts
  lib/          attribution.ts, analytics.ts, seo.ts
  pages/        one file per route template
```

All page content lives in typed data files in `src/content`. That keeps templates reusable and makes a later move to a CMS straightforward, since the data shapes become the CMS content model.

## 7. Phases

| Phase | Output | Review gate |
|---|---|---|
| 1. Inspect and plan | These 5 documents | Client or team answers the blocking questions |
| 2. Homepage | Running homepage, header, mega-menu, footer, quote form shell | Design direction approved |
| 3. Refine | Responsive, interaction and hierarchy pass | Sign-off on homepage |
| 4. Inner pages | Products, 5 categories, 4 manufacturers, audiences, resources, about, contact, quote | Content review |
| 5. Final checks | Production build, link check, a11y and SEO review, integration handover doc | Handover |

## 8. Main risks

| Risk | Impact | Mitigation |
|---|---|---|
| Positioning not confirmed | Copy and homepage built around the wrong story | Answer Q1 before Phase 2 sign-off |
| Manufacturer relationships overstated | Legal and trust risk, manufacturer complaints | Neutral wording ("we supply systems from") until each relationship is confirmed. No logos without permission |
| No real photography | Site looks generic | Use carefully chosen licensed imagery for the prototype, request project photos early |
| No technical content from client | Thin category pages that will not rank | Request spec sheets and product lines in week 1; use labelled placeholders until then |
| SPA in production | Weak indexing, poor AI visibility | Prerender or SSG in production |
| CMS expectation | Client cannot edit the site | Decide production platform before Phase 4 ends |
