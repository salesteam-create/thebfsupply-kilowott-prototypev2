import type { Manufacturer, ManufacturerSlug } from './types'

/**
 * Manufacturers named in the brief. "Known for" lines describe what each
 * manufacturer publicly makes. They do NOT claim any authorisation or exclusive
 * relationship with Blackforest Supply (OPEN_QUESTIONS Q8).
 */
export const manufacturers: Manufacturer[] = [
  {
    slug: 'atas-international',
    name: 'ATAS International',
    knownFor: 'Architectural metal wall, roof, soffit and louver systems.',
    categories: ['metal-wall-panels', 'metal-roofing', 'insulated-metal-panels'],
  },
  {
    slug: 'central-states',
    name: 'Central States',
    knownFor: 'Metal roofing, wall panels and metal building components.',
    categories: ['metal-roofing', 'metal-wall-panels', 'metal-building-supplies'],
  },
  {
    slug: 'centria',
    name: 'CENTRIA',
    knownFor: 'Insulated and architectural metal wall panel systems.',
    categories: ['insulated-metal-panels', 'metal-wall-panels'],
    tbc: 'Q2',
  },
  {
    slug: 's-5',
    name: 'S-5!',
    knownFor: 'Snow retention, seam clamps and attachment solutions for metal roofs.',
    categories: ['snow-guards', 'metal-building-supplies'],
  },
]

export const manufacturerBySlug = (slug: string): Manufacturer | undefined =>
  manufacturers.find((m) => m.slug === slug)

export const isManufacturerSlug = (value: string): value is ManufacturerSlug =>
  manufacturers.some((m) => m.slug === value)
