# Design System: Industrial Precision

Version 2, December 2026. Replaces the first "warm editorial" direction after homepage review: the first version read as too plain. This version takes its cues from high-contrast industrial and engineering sites: condensed type, concrete and ink surfaces, one hot accent, technical detailing and scroll-driven motion.

## 1. Brand basis

| Element | Decision |
|---|---|
| Logo | Existing Blackforest wordmark and monogram, unchanged. Charcoal version made for light backgrounds. Vector original still needed |
| Brand colour | Brass #B8955A is kept as the brand colour |
| Action colour | Signal orange #FF5A1F is added for actions only (agreed: option c, orange for actions, brass for brand) |
| Corners | Square, plus chamfered "cut corners" on buttons, cards and images, like sheet-metal blanks |

## 2. Colour tokens

| Token | Hex | Use |
|---|---|---|
| `paper` | #ECECE9 | Main surface (concrete white) |
| `paper-200` | #E1E1DD | Alternate light section |
| `paper-50` | #F6F6F4 | Cards on paper |
| `ink` | #141412 | Text, dark sections |
| `ink-800` | #1D1E1C | Mega-menu, raised dark surfaces |
| `steel` | #5C5F61 | Body text on light (5.4:1) |
| `mute` | #767672 | Second tone of two-tone headlines (4.3:1, large text only) |
| `signal` | #FF5A1F | Buttons (with ink text, 5.9:1), active states, markers, progress fills |
| `signal-700` | #B33A10 | Orange text and links on light surfaces (5.0:1) |
| `brass` / `brass-700` | #B8955A / #7A5C2C | Brand details and "To confirm" tags |

Rules:
- Orange is for actions and progress. It is never body text on light backgrounds; use `signal-700`.
- White text on signal orange fails contrast (3.1:1). Buttons use ink text.
- Translucent text on ink must be at least 60% opacity.

## 3. Typography

| Role | Font | Treatment |
|---|---|---|
| Display (H1, H2, numbers) | Archivo Variable | Width 72%, weight 750, uppercase, tight leading (0.84 to 0.92) |
| Sub-headings (H3) | Archivo Variable | Width 88%, weight 650, sentence case |
| Body | Inter Variable | 17px, line height 1.6 |
| Labels, buttons, nav | JetBrains Mono Variable | 11 to 13px, uppercase, tracked 0.06 to 0.08em |

Two-tone headlines: first line in `ink`, second in `mute`, e.g. "FIVE SYSTEMS. / ONE SUPPLIER."

Fonts are self-hosted from `public/fonts` (Latin and Latin Extended subsets) and the three Latin files are preloaded in `index.html`, which removed font-swap layout shift.

## 4. Technical detailing

- **Section label:** orange square marker, `/ A2` index in mono, label, crosshair `+` at the end of a hairline rule.
- **Construction grid:** faint 12-column hairlines behind light and dark sections (`grid-lines`, `grid-lines-dark`).
- **Figure captions:** "Fig. 01 / ..." mono captions under key visuals.
- **Cut corners:** `cut-corner` (bottom right) and `cut-corner-tl` (top left), size set with `--cut`.
- **Numbering:** large condensed numerals for steps and reasons; mono `/ 01` for small indexes.

## 5. Layout

- Max content width 100rem (1600px). Side padding 20 / 32 / 48 / 64px.
- Section rhythm varies: split, stacked and column heading layouts; pinned and editorial sections alternate with dark full-bleed bands.

## 6. Motion

One library: Framer Motion. Easing `[0.16, 1, 0.3, 1]`.

| Moment | Behaviour |
|---|---|
| Hero 3D bundle | Panels turn with scroll, straps release, panels fan apart; idle drift and pointer parallax. The hero is 150% tall with sticky content on desktop |
| Hero headline | Line-mask rise on desktop only (on phones it would delay the main paint) |
| Statement (A1) | Words light up one by one with scroll position |
| Stats | Count up once in view |
| Products (A2) | Desktop: section pins and scroll slides the cards horizontally, with a progress bar and counter |
| Why (A4) | Image unmasked and parallaxed with scroll |
| Process (A5) | Orange line fills with scroll; steps light up as it reaches them |
| Manufacturer ticker | Continuous marquee, pauses on hover |
| Reveals | Fade up 24px once at 20% visible |

Rules:
- Scrolling is never taken over. Pinned sections are sticky layouts; the scroll bar behaves normally.
- Only `transform`, `opacity` and `clip-path` are animated.
- With reduced motion: no pinning, no scrubbed effects, no marquee; content shows in its final state.

## 7. 3D hero

- React Three Fiber, procedural geometry (one extruded standing-seam profile reused for every panel; no model files).
- Code-split and loaded when the browser is idle after first paint. About 240 KB gzipped (three.js is the bulk; to trim in Phase 5).
- A pre-rendered still (`public/images/hero-bundle-poster.webp`, 26 KB) shows while loading and where WebGL is unavailable.
- Rendering pauses when the hero is off screen.

## 8. Accessibility baseline

- WCAG 2.2 AA contrast; 0 axe violations at 390 and 1440px.
- Visible focus ring (2px, signal-700 on light, signal on dark).
- Decorative duplicates (marquee copy, scroll-lit word layers, footer wordmark) are hidden from assistive tech; full text is provided once.
- Keyboard support for mega-menus, mobile menu and form; 44px minimum tap targets.
