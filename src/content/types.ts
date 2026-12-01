/** Reference to an open question in OPEN_QUESTIONS.md, e.g. "Q7". */
export type QuestionRef = `Q${number}`

export interface ResponsiveImage {
  /** Base path without size suffix, e.g. /images/roofing-panels */
  base: string
  alt: string
  /** width / height */
  ratio: number
}

export type CategorySlug =
  | 'metal-wall-panels'
  | 'insulated-metal-panels'
  | 'metal-roofing'
  | 'snow-guards'
  | 'metal-building-supplies'

export type ManufacturerSlug = 'atas-international' | 'central-states' | 'centria' | 's-5'

export interface Category {
  slug: CategorySlug
  /** Sheet number used in the product index */
  sheet: string
  name: string
  shortName: string
  summary: string
  applications: string[]
  manufacturers: ManufacturerSlug[]
  /** GA4 / GTM conversion event fired when a quote for this category is submitted */
  conversionEvent: string
  /** Prompt shown in the quote form requirements field */
  requirementsHint: string
  image: ResponsiveImage
  /** Primary search term from the SEO audit */
  keyword: string
}

export interface Manufacturer {
  slug: ManufacturerSlug
  name: string
  knownFor: string
  categories: CategorySlug[]
  /** Set when the manufacturer name or relationship is unconfirmed */
  tbc?: QuestionRef
}

export interface Audience {
  slug: string
  name: string
  summary: string
  needs: string[]
}

/* ---------- Long-form page content (Phase 4) ---------- */

export interface Faq {
  q: string
  a: string
  /** Answer depends on unconfirmed business facts */
  tbc?: QuestionRef
}

export interface TitledText {
  title: string
  body: string
}

export interface PageMeta {
  /** <title>, ideally under 60 characters */
  title: string
  /** Meta description, ideally under 155 characters */
  description: string
}

export interface CategoryDetail {
  meta: PageMeta
  /** H1 on the page. Includes the primary search term. */
  h1: string
  lead: string
  overview: string[]
  systems: TitledText[]
  /** Parameters a buyer specifies. `detail` explains the choice, never invents values. */
  specs: { label: string; detail: string }[]
  applications: TitledText[]
  /** What to send for an accurate quote */
  quoteChecklist: string[]
  faqs: Faq[]
  related: CategorySlug[]
}

export interface ManufacturerDetail {
  meta: PageMeta
  h1: string
  lead: string
  overview: string[]
  /** What to ask about in each category this manufacturer covers */
  categoryNotes: Partial<Record<CategorySlug, string>>
  faqs: Faq[]
}

export interface AudienceDetail {
  meta: PageMeta
  h1: string
  lead: string
  challenges: TitledText[]
  help: TitledText[]
  categories: CategorySlug[]
}
