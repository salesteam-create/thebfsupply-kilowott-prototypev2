# Conversion Strategy

How the site turns product and manufacturer searches into qualified quote requests, and how every request is traced to its source.

## 1. Main journeys

| Visitor | Arrives on | Wants | Path to enquiry |
|---|---|---|---|
| Contractor searching a product ("insulated metal panels") | Category page | Know you supply it, see specs, get a price | Category intro, specs, manufacturers, then the on-page form (category already set) |
| Contractor searching a brand ("Central States metal roofing") | Manufacturer page | Find a distributor for that brand | Overview, categories available, quote CTA (manufacturer prefilled) |
| Referral or returning visitor | Home | Check who you are, then ask | Home, category or quote CTA |
| Unsure what they need | Any page | Advice | "Not sure what you need?" route to the general enquiry form |
| Ready to buy | Any page | Fastest route to a quote | Header "Request a Quote" button, always visible |

Rule: a visitor should never be more than one click from a quote form, and the form should already know what they were looking at.

## 2. Calls to action

| CTA | Where | Action |
|---|---|---|
| Request a Quote (primary) | Header, all pages | /request-a-quote, with category prefilled if on a category page |
| Get pricing for [category] | Category hero | Scrolls to on-page form |
| Sticky quote bar | Category and manufacturer pages, after hero | Scrolls to on-page form or opens quote with manufacturer prefilled |
| Request [manufacturer] pricing | Manufacturer pages | /request-a-quote?manufacturer=atas-international |
| Contextual CTA after spec table | Category pages | Scrolls to form |
| Not sure what you need? | Mega-menu, home, products overview | /contact (general enquiry) |
| Phone and email links | Header (desktop), footer, contact | tel: and mailto:, tracked as events. Only shown once details are confirmed |
| Spec sheet download | Category and resources pages | Opens file, tracked. Placeholder until files are supplied |

Every button in the prototype performs one of these actions. No decorative buttons.

## 3. Quote form

### Structure: three steps, project first

Asking about the project first makes the form feel useful and gets more people started. Contact details come last, when the visitor is already invested.

**Step 1: Your project**

| Field | Type | Required | Notes |
|---|---|---|---|
| Product category | Select | Yes | Prefilled and shown as a locked chip on category pages, with a "change" link |
| Preferred manufacturer | Select (filtered by category) plus "No preference" | No | Prefilled on manufacturer pages |
| Project type | Select: New build, Re-roof or re-clad, Addition, Repair, Other | Yes | |
| Project location | ZIP code plus city or state | Yes | ZIP validated as 5 digits. Supports service-area filtering later |
| Timeline | Select: Bidding now, Within 3 months, 3 to 6 months, 6+ months | No | Strong qualification signal for sales |

**Step 2: Scope and files**

| Field | Type | Required | Notes |
|---|---|---|---|
| Project requirements | Textarea | Yes | Placeholder text tailored to category (for example "Profile, gauge, finish, approximate square footage") |
| Estimated quantity or scope | Text | No | Shown for categories where quantities make sense |
| Plans, drawings or specs | File upload, multiple | No | PDF, DWG, DXF, JPG, PNG. Max 25 MB per file, 5 files (limits TBC with backend). Drag and drop plus button |
| Additional comments | Textarea | No | Collapsed behind "Add a comment" to keep the step short |

**Step 3: Your details**

| Field | Type | Required | Notes |
|---|---|---|---|
| Full name | Text | Yes | |
| Company | Text | Yes | |
| Business email | Email | Yes | Format validation. Free email domains are allowed with a soft note, because many small contractors use them. Blocking them would lose real leads |
| Phone | Tel | Yes | US format, lenient |
| Role | Select: GC, Subcontractor or installer, Metal building contractor, Architect or specifier, Other | No | Helps sales and audience reporting |
| Consent | Checkbox | Yes (if required by privacy policy) | Wording TBC |

### Behaviour

- Progress bar with step names ("Project, Scope, Details") and "Step 1 of 3".
- Validate each step on "Continue". Errors appear inline under each field and in a summary at the top of the step, with focus moved to the summary.
- Back button keeps entered data.
- Draft saved in sessionStorage so an accidental refresh does not wipe the form.
- Submit button shows a loading state.
- Confirmation screen: thanks message, summary of what was sent, what happens next (placeholder: "We aim to reply within one business day", to be confirmed), and links back to the category.
- In the prototype, the confirmation screen clearly says: "Prototype: this enquiry has not been sent. Below is the data the live site would send." It shows the full payload, including attribution data, for review.

### Short form variant

The home page and manufacturer pages can use a compact starter (category plus ZIP plus "Continue") that opens the full form with those values carried over.

### General enquiry form (Contact page)

Name, company, email, phone, message, "What is this about?" (Quote, Product question, Become a supplier, Other). Fires `contact_general`.

## 4. Lead tracking and attribution

### What is captured with every submission

| Field | Source |
|---|---|
| `form_type` | `category_quote`, `general_quote`, `manufacturer_quote`, `contact` |
| `product_category` | Page context or field |
| `manufacturer` | Page context or field |
| `submitted_at` | ISO timestamp, browser clock (server should also stamp) |
| `page_url` | Page where the form was submitted |
| `landing_page` | First page of the session |
| `referrer` | `document.referrer` at landing |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` | URL at landing |
| `gclid`, `msclkid`, `fbclid` | URL at landing (for Google Ads and other ad platforms) |
| `traffic_source`, `traffic_medium` | Derived: UTMs if present, else referrer classified as organic, referral, direct, social or paid |
| `first_touch` | Same set of fields from the visitor's first ever visit |
| `last_touch` | Same set from the current session |
| Enquiry fields | Everything from the form |

### How capture works (frontend, prototype)

1. On first page load in a session, read UTMs, click IDs, referrer and landing URL.
2. Store as `last_touch` in sessionStorage.
3. If no `first_touch` exists, also store it in localStorage (90 day expiry). In production this must respect cookie consent.
4. Internal navigation never overwrites the touch data.
5. On submit, both touches are attached to the payload as hidden data.

Derived source rules (simple version):

- UTMs present: use them.
- gclid present, no UTMs: google / cpc.
- Referrer is a search engine: that engine / organic.
- Referrer is an AI assistant (chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com): that domain / ai_referral. This matters for the AEO work.
- Other referrer: domain / referral.
- None: (direct) / (none).

### Analytics events (dataLayer, GTM-ready)

All events are pushed to `window.dataLayer`. In the prototype they are also logged to the console and shown in a small debug panel (enabled with `?debug=1`) so they can be checked during review.

Conversion events, one per category as the brief requires:

| Event | Fires when |
|---|---|
| `quote_request_metal_wall_panels` | Quote submitted with category Metal Wall Panels |
| `quote_request_insulated_metal_panels` | Insulated Metal Panels |
| `quote_request_metal_roofing` | Metal Roofing Systems |
| `quote_request_snow_guards` | Snow Guards and Snow Retention |
| `quote_request_metal_building_supplies` | Metal Building Supplies |
| `quote_request_general` | Quote submitted with no category or "Not sure" |
| `contact_general` | Contact form submitted |

Each conversion event also carries `form_type`, `product_category`, `manufacturer`, `page_path` and source fields. A generic `generate_lead` event fires alongside, so GA4 has one event for total leads and separate events for each category.

Supporting events (not conversions):

| Event | Use |
|---|---|
| `quote_form_start` | First interaction with a form. Measures starts versus completions |
| `quote_form_step` | Each step completed, with step number. Shows where people drop off |
| `quote_form_error` | Validation errors, with field name (no values) |
| `file_upload_added` | File attached, with type and size only |
| `cta_click` | Any quote CTA, with location (header, hero, sticky, inline) |
| `phone_click`, `email_click` | Contact links |
| `spec_download` | Spec sheet downloads, with category and manufacturer |
| `mega_menu_open`, `nav_click` | Navigation use (optional, for UX review) |

No personal data (names, emails, phone numbers) goes into the dataLayer or GA4.

## 5. What the backend must do (not in the prototype)

| Requirement | Notes |
|---|---|
| Form endpoint | Receives JSON payload plus files, validates again server-side |
| Spam protection | Honeypot field (included in prototype markup) plus Cloudflare Turnstile or reCAPTCHA |
| File storage | Secure storage (for example S3 or Cloudflare R2) with signed links in the notification. Virus scanning recommended |
| Notification email | To the sales inbox or a routing rule by category (recipients TBC) |
| Auto-reply to the visitor | Confirmation with summary |
| CRM | Create contact, company and deal (or lead) with all attribution fields mapped to properties. HubSpot is a natural fit if they use it; CRM not yet confirmed |
| GA4 | Property, conversions marked for each category event, link to Google Ads |
| GTM | Container with GA4 config, event tags, Google Ads conversion tags, consent mode |
| Search Console and Bing Webmaster Tools | Verify domain, submit sitemap |
| Consent | Cookie banner and Google Consent Mode v2 if required for the audience. First-touch storage depends on consent |
| Call tracking | Optional dynamic number insertion if phone leads are significant |
| Lead source dashboard | Leads by category, source, campaign and landing page (proposal includes this) |

## 6. Success measures

Track from launch, compare month on month. These are measures, not targets, until a baseline exists.

- Quote requests per month, by category and by source.
- Form start rate and completion rate.
- Share of leads from organic search, AI referrals, paid search and direct.
- Share of leads from new companies (outside the parent company), tracked in the CRM. This is the closest website measure to the 50% business goal.
- Rankings for the 10 audit keywords.
