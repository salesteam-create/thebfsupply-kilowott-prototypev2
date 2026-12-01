import type { Category, CategorySlug } from './types'

/**
 * Product categories from the brief. Category to manufacturer links are a draft
 * based on public information and need client confirmation (OPEN_QUESTIONS Q4, Q8).
 */
export const categories: Category[] = [
  {
    slug: 'metal-wall-panels',
    sheet: '01',
    name: 'Metal Wall Panels',
    shortName: 'Wall panels',
    summary:
      'Exposed and concealed fastener wall panels for commercial, industrial and institutional facades.',
    applications: ['Commercial facades', 'Industrial buildings', 'Re-clad projects', 'Accent and feature walls'],
    manufacturers: ['atas-international', 'central-states', 'centria'],
    conversionEvent: 'quote_request_metal_wall_panels',
    requirementsHint: 'Panel profile, gauge, finish or colour, approximate square footage',
    image: {
      base: '/images/wall-panels-faceted',
      alt: 'Faceted metal wall panels on a commercial facade, catching warm light',
      ratio: 1600 / 1067,
    },
    keyword: 'metal wall panels',
  },
  {
    slug: 'insulated-metal-panels',
    sheet: '02',
    name: 'Insulated Metal Panels',
    shortName: 'Insulated panels',
    summary:
      'Single-component wall and roof panels that combine the exterior skin, insulation and interior liner.',
    applications: ['Warehouses and distribution', 'Cold storage', 'Manufacturing', 'Data and tech facilities'],
    manufacturers: ['centria', 'atas-international', 'central-states'],
    conversionEvent: 'quote_request_insulated_metal_panels',
    requirementsHint: 'Panel thickness or R-value target, wall or roof, finish, approximate square footage',
    image: {
      base: '/images/insulated-panels-facade',
      alt: 'Grey insulated metal panel facade on a modern commercial building',
      ratio: 1600 / 1067,
    },
    keyword: 'insulated metal panels',
  },
  {
    slug: 'metal-roofing',
    sheet: '03',
    name: 'Metal Roofing Systems',
    shortName: 'Metal roofing',
    summary:
      'Standing seam and exposed fastener roof systems for low-slope and steep-slope commercial roofs.',
    applications: ['New commercial roofs', 'Re-roofing', 'Metal buildings', 'Architectural roofs'],
    manufacturers: ['atas-international', 'central-states', 'centria'],
    conversionEvent: 'quote_request_metal_roofing',
    requirementsHint: 'Roof system type, slope, gauge, finish, approximate roof area',
    image: {
      base: '/images/roofing-panels',
      alt: 'Metal roof panels with raised seams running down a large commercial roof',
      ratio: 1600 / 900,
    },
    keyword: 'commercial roofing supply',
  },
  {
    slug: 'snow-guards',
    sheet: '04',
    name: 'Snow Guards and Snow Retention',
    shortName: 'Snow retention',
    summary:
      'Snow guards, snow fence systems and seam clamps that hold snow on metal roofs and protect people and property below.',
    applications: ['Standing seam roofs', 'Exposed fastener roofs', 'Entrances and walkways', 'Roof-mounted equipment'],
    manufacturers: ['s-5', 'central-states'],
    conversionEvent: 'quote_request_snow_guards',
    requirementsHint: 'Roof profile or seam type, roof length and slope, project location (snow load)',
    image: {
      base: '/images/snow-retention-roofline',
      alt: 'Long metal roof edge with standing seams against a clear sky',
      ratio: 1600 / 941,
    },
    keyword: 'metal roof snow guards',
  },
  {
    slug: 'metal-building-supplies',
    sheet: '05',
    name: 'Metal Building Supplies',
    shortName: 'Metal building supplies',
    summary:
      'Panels, trim, fasteners, closures and accessories for pre-engineered and conventional metal buildings.',
    applications: ['Pre-engineered metal buildings', 'Agricultural and storage', 'Light industrial', 'Additions and repairs'],
    manufacturers: ['central-states', 's-5'],
    conversionEvent: 'quote_request_metal_building_supplies',
    requirementsHint: 'Building size, panel and trim needs, colours, fastener and accessory list',
    image: {
      base: '/images/metal-building',
      alt: 'Light grey metal-clad industrial building with a row of windows',
      ratio: 1600 / 1067,
    },
    keyword: 'metal building supply',
  },
]

export const categoryBySlug = (slug: string): Category | undefined =>
  categories.find((c) => c.slug === slug)

export const isCategorySlug = (value: string): value is CategorySlug =>
  categories.some((c) => c.slug === value)
