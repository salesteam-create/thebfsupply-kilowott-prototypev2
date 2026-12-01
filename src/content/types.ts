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
