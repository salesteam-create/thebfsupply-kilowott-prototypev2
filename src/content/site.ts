import type { Audience, QuestionRef } from './types'

/**
 * Business details. Anything not confirmed by the client carries a `tbc`
 * reference to OPEN_QUESTIONS.md and renders with a visible "TBC" tag.
 */
export const site = {
  name: 'Blackforest Supply',
  nameTbc: 'Q3' as QuestionRef,
  tagline: 'Commercial exterior systems distributor',
  contact: {
    phoneDisplay: '(000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'quotes@example.com',
    tbc: 'Q6' as QuestionRef,
  },
  address: {
    line1: '1650 Watermark Dr',
    city: 'Columbus',
    region: 'OH',
    postal: '43215',
    tbc: 'Q6' as QuestionRef,
  },
  serviceArea: {
    text: 'Service area to be confirmed',
    tbc: 'Q7' as QuestionRef,
  },
  responseTime: {
    text: 'We aim to reply within one business day.',
    tbc: 'Q15' as QuestionRef,
  },
} as const

export interface Reason {
  title: string
  body: string
  tbc?: QuestionRef
}

/** Value proposition. Drawn from the current site and the brief; all need confirming. */
export const reasons: Reason[] = [
  {
    title: 'Access to manufacturers that sell through distributors',
    body: 'The manufacturers in your spec supply contractors through distributors. We are your route to their systems.',
    tbc: 'Q8',
  },
  {
    title: 'Help choosing the right system',
    body: 'Profiles, gauges, finishes and attachment details matched to your drawings, spec and budget.',
    tbc: 'Q13',
  },
  {
    title: 'Project pricing, not catalog pricing',
    body: 'Quotes built around your quantities, schedule and delivery location.',
  },
  {
    title: 'Support from bid to delivery',
    body: 'One contact from pre-construction through closeout, coordinating lead times so materials arrive when the crew is ready.',
    tbc: 'Q13',
  },
]

export interface ProcessStep {
  title: string
  body: string
}

export const processSteps: ProcessStep[] = [
  {
    title: 'Send your drawings',
    body: 'Share plans, specs or a takeoff, or just describe the job. Partial information is fine.',
  },
  {
    title: 'We match the system',
    body: 'We review the scope and recommend systems from the manufacturers that fit the spec and budget.',
  },
  {
    title: 'You get a project quote',
    body: 'Pricing, lead times and options in one quote you can carry into your bid.',
  },
  {
    title: 'We coordinate delivery',
    body: 'Orders, submittals and delivery timing managed through to the job site.',
  },
]

export const audiences: Audience[] = [
  {
    slug: 'general-contractors',
    name: 'General Contractors',
    summary: 'Exterior packages priced and scheduled to fit your bid and your build sequence.',
    needs: ['Bid-ready pricing', 'Reliable lead times', 'One supplier for wall, roof and accessories'],
  },
  {
    slug: 'metal-building-contractors',
    name: 'Metal Building Contractors',
    summary: 'Panels, trim, fasteners and snow retention for pre-engineered and conventional metal buildings.',
    needs: ['Complete material lists', 'Colour and trim matching', 'Fast turnaround on repeat jobs'],
  },
  {
    slug: 'construction-professionals',
    name: 'Architects and Specifiers',
    summary: 'Help comparing systems, finding equivalents and getting product data into your specs.',
    needs: ['System comparisons', 'Spec and submittal data', 'Budget pricing early in design'],
  },
]

export interface ResourceTeaser {
  type: string
  title: string
  summary: string
}

/** Planned resources. Content not yet written (OPEN_QUESTIONS Q9). */
export const resourceTeasers: ResourceTeaser[] = [
  {
    type: 'Guide',
    title: 'Exposed or concealed fastener wall panels: how to choose',
    summary: 'Cost, appearance, thermal movement and maintenance compared for commercial facades.',
  },
  {
    type: 'Guide',
    title: 'Snow retention on standing seam roofs',
    summary: 'How snow guard layout is worked out, and the information a supplier needs to size a system.',
  },
  {
    type: 'Checklist',
    title: 'What to include in a metal panel quote request',
    summary: 'The drawings, quantities and details that get you an accurate price the first time.',
  },
]
