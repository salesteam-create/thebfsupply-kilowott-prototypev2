import { z } from 'zod'
import { categories } from '@/content/categories'
import { manufacturers } from '@/content/manufacturers'

export const NOT_SURE = 'not-sure' as const
export const NO_PREFERENCE = 'no-preference' as const

const categoryValues = [...categories.map((c) => c.slug), NOT_SURE] as unknown as [string, ...string[]]
const manufacturerValues = [...manufacturers.map((m) => m.slug), NO_PREFERENCE] as unknown as [string, ...string[]]

export const projectTypes = [
  { value: 'new-build', label: 'New build' },
  { value: 're-roof-re-clad', label: 'Re-roof or re-clad' },
  { value: 'addition', label: 'Addition or expansion' },
  { value: 'repair', label: 'Repair or replacement' },
  { value: 'other', label: 'Other' },
] as const

export const timelines = [
  { value: 'bidding-now', label: 'Bidding now' },
  { value: 'within-3-months', label: 'Within 3 months' },
  { value: '3-6-months', label: '3 to 6 months' },
  { value: '6-plus-months', label: '6 months or more' },
] as const

export const roles = [
  { value: 'general-contractor', label: 'General contractor' },
  { value: 'subcontractor-installer', label: 'Subcontractor or installer' },
  { value: 'metal-building-contractor', label: 'Metal building contractor' },
  { value: 'architect-specifier', label: 'Architect or specifier' },
  { value: 'owner-developer', label: 'Owner or developer' },
  { value: 'other', label: 'Other' },
] as const

const enumOf = <T extends readonly { value: string }[]>(list: T) =>
  list.map((i) => i.value) as unknown as [T[number]['value'], ...T[number]['value'][]]

export const stepSchemas = [
  z.object({
    category: z.enum(categoryValues, { error: 'Choose a product category, or "Not sure yet".' }),
    manufacturer: z.enum(manufacturerValues).or(z.literal('')),
    projectType: z.enum(enumOf(projectTypes), { error: 'Choose the type of project.' }),
    zip: z
      .string()
      .trim()
      .regex(/^\d{5}$/, 'Enter the 5-digit ZIP code of the project site.'),
    cityState: z.string().trim().max(80, 'Keep this under 80 characters.'),
    timeline: z.enum(enumOf(timelines)).or(z.literal('')),
  }),
  z.object({
    requirements: z
      .string()
      .trim()
      .min(10, 'Tell us a little about what you need (at least 10 characters).')
      .max(2000, 'Keep this under 2,000 characters.'),
    quantity: z.string().trim().max(200, 'Keep this under 200 characters.'),
    comments: z.string().trim().max(2000, 'Keep this under 2,000 characters.'),
  }),
  z.object({
    name: z.string().trim().min(2, 'Enter your name.').max(100),
    company: z.string().trim().min(2, 'Enter your company name.').max(120),
    email: z.email({ error: 'Enter a valid email address, like name@company.com.' }),
    phone: z
      .string()
      .trim()
      .refine((v) => v.replace(/\D/g, '').length >= 10, 'Enter a phone number with area code.'),
    role: z.enum(enumOf(roles)).or(z.literal('')),
    consent: z.literal(true, { error: 'Please confirm we can contact you about this request.' }),
  }),
] as const

export type QuoteValues = {
  category: string
  manufacturer: string
  projectType: string
  zip: string
  cityState: string
  timeline: string
  requirements: string
  quantity: string
  comments: string
  name: string
  company: string
  email: string
  phone: string
  role: string
  consent: boolean
  /** Honeypot. Must stay empty. */
  website: string
}

export const emptyValues: QuoteValues = {
  category: '',
  manufacturer: '',
  projectType: '',
  zip: '',
  cityState: '',
  timeline: '',
  requirements: '',
  quantity: '',
  comments: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  role: '',
  consent: false,
  website: '',
}

export const stepFields: (keyof QuoteValues)[][] = [
  ['category', 'manufacturer', 'projectType', 'zip', 'cityState', 'timeline'],
  ['requirements', 'quantity', 'comments'],
  ['name', 'company', 'email', 'phone', 'role', 'consent'],
]

export const stepLabels = ['Project', 'Scope', 'Your details'] as const

export type FieldErrors = Partial<Record<keyof QuoteValues | 'files', string>>

export const validateStep = (step: number, values: QuoteValues): FieldErrors => {
  const schema = stepSchemas[step]
  if (!schema) return {}
  const result = schema.safeParse(values)
  if (result.success) return {}
  const errors: FieldErrors = {}
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof QuoteValues
    if (key && !errors[key]) errors[key] = issue.message
  }
  return errors
}

/* Files */
export const FILE_LIMITS = {
  maxFiles: 5,
  maxBytes: 25 * 1024 * 1024,
  extensions: ['pdf', 'dwg', 'dxf', 'jpg', 'jpeg', 'png', 'xlsx', 'xls', 'csv'],
}

export const checkFile = (file: File): string | null => {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (!FILE_LIMITS.extensions.includes(ext)) return `${file.name}: file type not accepted.`
  if (file.size > FILE_LIMITS.maxBytes) return `${file.name}: larger than 25 MB.`
  return null
}

export const formatBytes = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`

const FREE_EMAIL = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com', 'icloud.com', 'live.com', 'msn.com']
export const isFreeEmail = (email: string) => FREE_EMAIL.includes(email.split('@')[1]?.toLowerCase().trim() ?? '')
