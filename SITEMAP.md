# Sitemap

Proposed structure for the new site, with URLs, page purpose, target search intent and the quote form and conversion event attached to each page.

## 1. Page tree

```
/                                         Home
/products                                 Products overview
  /products/metal-wall-panels             Metal Wall Panels
  /products/insulated-metal-panels        Insulated Metal Panels
  /products/metal-roofing                 Metal Roofing Systems
  /products/snow-guards                   Snow Guards and Snow Retention
  /products/metal-building-supplies       Metal Building Supplies
/manufacturers                            Manufacturers overview
  /manufacturers/atas-international       ATAS International
  /manufacturers/central-states           Central States
  /manufacturers/centria                  CENTRIA (to be confirmed, brief says "Sentria")
  /manufacturers/s-5                      S-5!
/who-we-serve                             Who We Serve overview
  /who-we-serve/general-contractors
  /who-we-serve/metal-building-contractors
  /who-we-serve/construction-professionals
/resources                                Resources (guides, spec sheet library, FAQs)
/about                                    About
/contact                                  Contact and general enquiry
/request-a-quote                          Request a Quote (general, category chosen in form)
/privacy                                  Privacy policy (placeholder, needed for forms and analytics)
*                                         404 page with links to categories and quote
```

## 2. Page details

| URL | H1 (draft) | Primary intent | Form | Conversion event |
|---|---|---|---|---|
| / | Draft in Phase 2 | Brand, "commercial metal panel distributor" | Short quote starter | quote_request_general (or category if chosen) |
| /products | Commercial exterior building systems | Overview, internal linking hub | CTA to quote | n/a |
| /products/metal-wall-panels | Metal Wall Panels | metal wall panels (2,900) | Category form, category locked | quote_request_metal_wall_panels |
| /products/insulated-metal-panels | Insulated Metal Panels | insulated metal panels (2,400) | Category form | quote_request_insulated_metal_panels |
| /products/metal-roofing | Commercial Metal Roofing Systems | commercial roofing supply (590), roof panel and standing seam terms | Category form | quote_request_metal_roofing |
| /products/snow-guards | Snow Guards and Snow Retention Systems | metal roof snow guards (2,400), s5 clamps (260) | Category form | quote_request_snow_guards |
| /products/metal-building-supplies | Metal Building Supplies | metal building supply (2,400) | Category form | quote_request_metal_building_supplies |
| /manufacturers | Manufacturers we supply | Brand overview | CTA | n/a |
| /manufacturers/atas-international | ATAS International | atas international (880), atas metal panels (260) | Quote CTA, manufacturer prefilled | Event from category chosen, else quote_request_general |
| /manufacturers/central-states | Central States Metal Roofing and Wall Panels | central states metal roofing (480) | Quote CTA, manufacturer prefilled | As above |
| /manufacturers/centria | CENTRIA (TBC) | Brand term, volume not in audit | Quote CTA | As above |
| /manufacturers/s-5 | S-5! Snow Guards and Roof Attachments | s-5 snow guards (320), s5 clamps (260) | Quote CTA, manufacturer prefilled | As above |
| /who-we-serve/* | Per audience | Supports trust and journeys, low search value | CTA | n/a |
| /resources | Technical resources | Guides and spec downloads (supports AI search) | CTA | spec_download events |
| /about | About Blackforest Supply | Brand, entity information for search and AI | CTA | n/a |
| /contact | Contact us | Brand, location | General enquiry form | contact_general |
| /request-a-quote | Request a quote | Direct conversion | Full form, category selectable | quote_request_{category} or quote_request_general |

Notes:

- `/products/snow-guards` is shorter than "snow-guards-and-snow-retention" and matches the main search term. The H1 and title still cover "snow retention".
- `/manufacturers/s-5` avoids the "!" which is not URL-safe. The brand is written "S-5!" in copy.
- Category URLs sit under `/products/` so the structure stays clear if more categories are added (rainscreen, louvers, soffits from the proposal).
- Each manufacturer page links to the category pages where its systems appear, and each category page lists its manufacturers. This two-way linking is the main internal-link structure.

## 3. Category to manufacturer map (draft, needs client confirmation)

Based on what each manufacturer is publicly known to make. This is NOT confirmation that Blackforest supplies these lines.

| Category | ATAS | Central States | CENTRIA (TBC) | S-5! |
|---|:-:|:-:|:-:|:-:|
| Metal Wall Panels | Yes | Yes | Yes | |
| Insulated Metal Panels | TBC | TBC | Yes | |
| Metal Roofing Systems | Yes | Yes | TBC | |
| Snow Guards and Snow Retention | | TBC | | Yes |
| Metal Building Supplies | TBC | Yes | | Yes (attachments) |

The prototype shows this map with a visible "to be confirmed" marker until the client approves it.

## 4. Navigation

### Header (desktop)

`Logo | Products (mega-menu) | Manufacturers (mega-menu) | Who We Serve | Resources | About | Contact | [phone, if confirmed] | Request a Quote (primary button)`

Products mega-menu:
- Left: the five categories, each with a one-line description and a small image.
- Right: a featured panel with "Not sure what you need?" linking to the general enquiry route, and "Browse all products".

Manufacturers mega-menu:
- Each manufacturer with a short "known for" line and the categories it appears in.
- Logos only once permission is confirmed. Text wordmarks until then.

### Header (mobile)

Logo, Request a Quote button (always visible), menu button. Full-screen menu with expandable Products and Manufacturers groups, contact details at the bottom.

### Sticky quote CTA

On category and manufacturer pages, a slim bar appears after the visitor scrolls past the hero: "Pricing for [category]? Request a quote". It links to the on-page form (anchor) instead of a separate page, so the category context is kept. On mobile it sits at the bottom of the screen.

### Footer

Columns: Products, Manufacturers, Company (About, Who We Serve, Resources, Contact), Contact details (address, phone, email, all TBC), service area line (TBC). Legal row: copyright, privacy.

## 5. Existing URL inventory and redirect map

The current site has six indexed pages (from its Wix sitemap, last modified 31 July 2026).

| Current URL | Current title | Proposed action | Target |
|---|---|---|---|
| / | Blackforest Supply \| Specialty Infrastructure Partner \| 1650 Watermark Dr, Columbus, OH 43215, USA | Keep URL, new content | / |
| /exterior-architectural-systems | EXTERIOR ARCHITECTURAL SYSTEMS \| Blackforest Supply | 301 | /products |
| /envelope-performance-integrated-components | ENVELOPE PERFORMANCE & INTEGRATED COMPONENTS \| My Site 2 | 301 | /products |
| /high-end-interior-architectural-finishes | HIGH-END INTERIOR ARCHITECTURAL FINISHES \| Blackforest Supply | Depends on Q1 | Keep as a page if interiors are still sold, else 301 to /products |
| /adaptive-technology-interior-solutions | ADAPTIVE TECHNOLOGY INTERIOR SOLUTIONS \| Blackforest Supply | Depends on Q1 | As above |
| /partner-with-us | PARTNER WITH US \| Blackforest Supply | 301 | /contact |

Observations:

- One live page has the Wix default title "My Site 2". Low impact now, but it shows titles were never set deliberately.
- The current pages rank for no product terms, so redirects mainly protect backlinks and bookmarks, not rankings.
- Before launch, pull the backlink "indexed pages" report to see which URLs the 2,233 referring domains link to. If many point at URLs not in the sitemap, add redirects for those too. This costs Semrush API units, so we will confirm before running it.
- If the production site stays on Wix, redirects are set in Wix's URL redirect manager. If it moves, they go in the new host's config.
