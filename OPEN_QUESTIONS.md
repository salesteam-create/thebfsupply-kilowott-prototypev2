# Open Questions

Grouped by when we need the answer. The prototype will use clearly labelled placeholders for anything not yet confirmed.

## A. Needed before homepage sign-off (Phase 2 to 3)

These change the homepage message and design. We can build with placeholders, but the homepage cannot be approved without them.

**Q1. Positioning.** The current site describes a "specialty infrastructure partner" for mission-critical and data center construction, with interiors, operational jobsite support and prefabrication. The brief describes an exterior building systems distributor. Which is correct today?
- Are high-end interiors, adaptive technology interiors, data center work, operational support and prefab still active lines of business?
- If yes, should they appear on the new site (secondary section, separate page) or be dropped?

**Q2. "Sentria".** We could not find a manufacturer called Sentria. Is this CENTRIA (Nucor's insulated and architectural metal panel brand)? If not, please send the manufacturer's website.

**Q3. Brand name spelling.** The logo and current site use "Blackforest Supply". The brief uses "Black Forest Supply". Which is the official name for titles, schema and directory listings? Is there a legal entity name that differs?

**Q4. Product categories.** The brief lists five categories. The proposal sent to the client lists six, including architectural/rainscreen panels, louvers and sunshades, and soffits and trim, which also appear on the current site. Which categories are confirmed for launch?

**Q5. Brand colours.** The current identity is charcoal, warm off-white and brass/gold (#B8955A), with a monochrome logo. There is no green. Do we keep this palette (our recommendation), or does the client want a green introduced?

**Q6. Contact details.** Please confirm the public phone number, email and address. The current page title shows 1650 Watermark Dr, Columbus, OH 43215. Is this an office, a warehouse, or both? Can it be published?

**Q7. Service area.** Which states or regions does the business serve? Is delivery nationwide? This affects copy, schema, Google Ads targeting and AI search answers.

## B. Needed before inner pages (Phase 4)

**Q8. Manufacturer relationships.** For each of ATAS, Central States, CENTRIA (TBC) and S-5!:
- What is the relationship? Authorised distributor, dealer, or buys through another distributor?
- Can we say "authorised"? Can we use their logos and imagery?
- Which product lines from each are actually supplied? (We drafted a category map in SITEMAP.md section 3 from public information. It needs checking.)
- Are there other manufacturers to add?

**Q9. Technical content.** For each category: profiles, gauges, materials, finishes, warranties, typical applications, and spec sheet PDFs the client is allowed to share. Without this, category pages will be thin and unlikely to rank.

**Q10. Production platform.** The proposal promises a site the client can edit. The brief specifies React and Vite. Options:
- React prototype becomes production with prerendering, plus a headless CMS for content.
- Prototype is the design reference, production built on a CMS platform.
Who decides, and when? This affects how the prototype's content model is structured.

**Q11. Parent company.** Should the parent company be named on the site? Is the relationship a selling point (scale, stability) or something to keep neutral to attract outside customers?

**Q12. Credibility content.** Do any of these exist and can they be published?
- Years in business, team size, leadership bios and photos
- Project photos or case studies
- Testimonials from customers (with permission)
- Certifications, memberships (for example MBCEA, NRCA, local builder associations)
- Inventory or stocking claims. The current site says "we hold inventory". Is that true, and for which products?

**Q13. Services.** The current site mentions procurement support, pre-construction to closeout partnership, technical guidance and coordination. Which of these are real services to feature (for example takeoffs, bid support, submittals, delivery scheduling)?

**Q14. Imagery.** Does the client have any project or product photography? If not, are they comfortable with licensed stock for launch?

## C. Needed before launch (integration and tracking)

**Q15. Lead routing.** Who receives quote requests? One inbox, or routed by category or region? Expected response time we can promise on the confirmation screen?

**Q16. CRM.** What CRM or lead system does the business use, if any? Who owns it?

**Q17. Analytics access.** Do GA4, Google Tag Manager, Search Console, Google Business Profile or Google Ads accounts already exist? Who has admin access?

**Q18. Domain and current site access.** Who controls the domain, DNS and the Wix account? Needed for redirects and verification.

**Q19. File uploads.** Acceptable file types and size limits for drawings? Any security or retention requirements?

**Q20. Privacy and consent.** Is there an existing privacy policy? Any legal requirement for a cookie consent banner? This decides whether first-touch attribution can be stored before consent.

**Q21. Backlinks.** The audit found 2,233 referring domains with an authority score of 2. Before launch we recommend pulling the list of linked URLs and a toxicity review. This uses Semrush API units, so we will estimate the cost and confirm before running it.

## Assumptions used in the prototype until answered

| Topic | Prototype assumption | Shown as |
|---|---|---|
| Positioning | Exterior building systems distributor (per brief) | Final copy, flagged in review |
| Name | "Blackforest Supply" (matches logo) | Final |
| Manufacturers | ATAS International, Central States, CENTRIA (TBC), S-5! | "TBC" badge on CENTRIA; neutral wording for all ("systems we supply from") |
| Relationships | No "authorised" or "official" claims | n/a |
| Categories | Brief's five | Final |
| Specs | Category-level descriptions only, no numbers unless publicly documented by the manufacturer | "Spec details to be confirmed" placeholder blocks |
| Contact | Placeholder phone and email, Columbus OH address marked TBC | Placeholder badge |
| Service area | Not stated | "Service area to be confirmed" placeholder |
| Testimonials, logos, case studies | None | Section omitted or placeholder frame clearly marked |
| Imagery | Licensed stock, logged in IMAGE_SOURCES.md | n/a |
