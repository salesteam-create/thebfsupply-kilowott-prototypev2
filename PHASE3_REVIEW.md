# Phase 3: Review and Refine

Homepage review, 1 December 2026. Tested at 390, 768, 1024, 1280, 1440 and 1920px wide.

## How it was checked

- Automated audit at each width: horizontal overflow, tap target size, heading order, image alt text, layout shift (CLS) and largest contentful paint (LCP).
- Accessibility scan with axe-core (WCAG 2.0/2.1 A and AA plus best practice) at 390 and 1440px.
- Interaction test suite (32 checks): mega-menus, keyboard access, mobile menu, CTA prefill, form validation, file upload, submission, analytics events, attribution, category page, 404, reduced motion.
- Visual design critique of full-page screenshots at each width.

## Results

| Check | Before | After |
|---|---|---|
| axe accessibility violations | 23 (colour contrast) | 0 |
| Mobile LCP (local) | 1.8 s | 0.2 s |
| CLS | 0 | 0 |
| Horizontal overflow | Header at 1024px | None |
| Tap targets under 24px | 3 to 7 per width | 0 |
| Interaction tests | 31 of 32 | 32 of 32 |

LCP figures are from a local server without network throttling, so they show relative improvement, not real-world load time.

## Fixes

**Accessibility and usability**
- Raised contrast on all secondary text: translucent text on dark surfaces is now at least 60% opacity (6.1:1 or better); steel text on light surfaces is solid (5.7:1).
- Full navigation now appears from 1280px. Between 1024 and 1279px the header uses the menu button, so it no longer wraps or overflows.
- Header phone number shows from 1536px only, where there is room.
- Larger tap areas for the logo, header phone link, footer privacy link and inline category links.

**Performance**
- The hero image no longer fades in from invisible. It now reveals with a clip and scale only, so the browser can paint it immediately.

**Design quality**
- Varied the section rhythm. Six sections shared one heading layout; there are now three (split, stacked, column) so the page no longer repeats one pattern.
- "Who We Serve" changed from three generic cards to an editorial split: sticky heading on the left, large audience rows on the right.
- Manufacturers changed from boxed cards with pill tags to large type separated by hairline column rules, with categories as plain text links.
- Process steps now use large numerals and rules that draw in step by step.
- Scaled down the "How it works" headline so it no longer competes with the hero.
- Removed the background seam texture from the manufacturer section, where it clashed with the column rules.
- Wider image crop on the "Why" section below desktop, so phones scroll less.
- Moved the manufacturer strip in the hero to a stacked layout below 1280px.

## Still open

- JavaScript bundle is about 200 KB gzipped. Route-level code splitting is planned for Phase 5.
- Imagery is stock. The snow retention image does not show snow guards and should be replaced first.
- All placeholder content (TBC tags) still depends on the answers in OPEN_QUESTIONS.md.
