import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Loader2, Lock, Pencil } from 'lucide-react'
import { categories, categoryBySlug } from '@/content/categories'
import { manufacturerBySlug, manufacturers } from '@/content/manufacturers'
import type { CategorySlug, ManufacturerSlug } from '@/content/types'
import { useQuotePrefill } from '@/store/quote.store'
import { track, type EventName } from '@/lib/analytics'
import { getAttribution } from '@/lib/attribution'
import { EASE_OUT } from '@/lib/motion'
import { Button } from '@/components/ui/Button'
import { TbcTag } from '@/components/ui/TbcTag'
import { SelectField, TextAreaField, TextField } from './Fields'
import { FileDrop } from './FileDrop'
import { QuoteProgress } from './QuoteProgress'
import { QuoteConfirmation } from './QuoteConfirmation'
import {
  NOT_SURE,
  NO_PREFERENCE,
  emptyValues,
  isFreeEmail,
  projectTypes,
  roles,
  stepLabels,
  timelines,
  validateStep,
  type FieldErrors,
  type QuoteValues,
} from './schema'

export type FormType = 'general_quote' | 'category_quote' | 'manufacturer_quote'

interface QuoteFormProps {
  formType: FormType
  /** Category pages lock the category to the page */
  lockedCategory?: CategorySlug
  defaultManufacturer?: ManufacturerSlug
  /** Used to keep separate drafts per page */
  draftKey: string
}

const fieldLabels: Partial<Record<keyof QuoteValues | 'files', string>> = {
  category: 'Product category',
  manufacturer: 'Preferred manufacturer',
  projectType: 'Project type',
  zip: 'Project ZIP code',
  cityState: 'City and state',
  timeline: 'Timeline',
  requirements: 'Project requirements',
  quantity: 'Estimated quantity or scope',
  comments: 'Additional comments',
  name: 'Full name',
  company: 'Company',
  email: 'Business email',
  phone: 'Phone',
  role: 'Your role',
  consent: 'Contact consent',
}

const readDraft = (key: string): Partial<QuoteValues> | null => {
  try {
    const raw = sessionStorage.getItem(key)
    return raw ? (JSON.parse(raw) as Partial<QuoteValues>) : null
  } catch {
    return null
  }
}

const SUBMIT_DELAY_MS = 900

export const QuoteForm = ({ formType, lockedCategory, defaultManufacturer, draftKey }: QuoteFormProps) => {
  const uid = useId()
  const reduce = useReducedMotion()
  const storageKey = `bfs_quote_draft_${draftKey}`

  const [values, setValues] = useState<QuoteValues>(() => ({
    ...emptyValues,
    ...readDraft(storageKey),
    ...(lockedCategory ? { category: lockedCategory } : {}),
    ...(defaultManufacturer ? { manufacturer: defaultManufacturer } : {}),
    consent: false,
  }))
  const [files, setFiles] = useState<File[]>([])
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [showSummary, setShowSummary] = useState(false)
  const [categoryLocked, setCategoryLocked] = useState(Boolean(lockedCategory))
  const [showComments, setShowComments] = useState(Boolean(values.comments))
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<Record<string, unknown> | null>(null)

  const started = useRef(false)
  const summaryRef = useRef<HTMLDivElement>(null)
  const stepHeadingRef = useRef<HTMLHeadingElement>(null)
  const isFirstRender = useRef(true)

  const category = categoryBySlug(values.category)
  const categoryName = category?.name ?? 'General'

  // Persist draft (no files, no consent)
  useEffect(() => {
    try {
      const { consent: _c, website: _w, ...rest } = values
      sessionStorage.setItem(storageKey, JSON.stringify(rest))
    } catch {
      /* ignore */
    }
  }, [values, storageKey])

  // Respond to prefill from CTAs elsewhere on the page
  const prefillVersion = useQuotePrefill((s) => s.version)
  useEffect(() => {
    if (prefillVersion === 0) return
    const { category: c, manufacturer: m } = useQuotePrefill.getState()
    setValues((v) => ({
      ...v,
      ...(c && !lockedCategory ? { category: c } : {}),
      ...(m ? { manufacturer: m } : {}),
    }))
    if (c && !lockedCategory) setCategoryLocked(false)
    setSubmitted(null)
    setStep(0)
  }, [prefillVersion, lockedCategory])

  // Move focus to the step heading on step change (not on first render)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    stepHeadingRef.current?.focus({ preventScroll: false })
  }, [step])

  const manufacturerOptions = useMemo(() => {
    const list =
      category && values.category !== NOT_SURE
        ? manufacturers.filter((m) => m.categories.includes(category.slug))
        : manufacturers
    return [
      ...list.map((m) => ({ value: m.slug, label: m.tbc ? `${m.name} (to be confirmed)` : m.name })),
      { value: NO_PREFERENCE, label: 'No preference' },
    ]
  }, [category, values.category])

  const markStarted = () => {
    if (started.current) return
    started.current = true
    track('quote_form_start', { form_type: formType, product_category: values.category || undefined })
  }

  const set = <K extends keyof QuoteValues>(key: K, value: QuoteValues[K]) => {
    markStarted()
    setValues((v) => {
      const next = { ...v, [key]: value }
      // Clear manufacturer if it no longer fits the chosen category
      if (key === 'category' && v.manufacturer && v.manufacturer !== NO_PREFERENCE) {
        const m = manufacturerBySlug(v.manufacturer)
        const c = categoryBySlug(value as string)
        if (m && c && !m.categories.includes(c.slug)) next.manufacturer = ''
      }
      return next
    })
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const fid = (name: string) => `${uid}-${name}`

  const failStep = (stepErrors: FieldErrors) => {
    setErrors(stepErrors)
    setShowSummary(true)
    track('quote_form_error', {
      form_type: formType,
      step: step + 1,
      fields: Object.keys(stepErrors).join(','),
    })
    window.requestAnimationFrame(() => summaryRef.current?.focus())
  }

  const next = () => {
    const stepErrors = validateStep(step, values)
    if (Object.keys(stepErrors).length) return failStep(stepErrors)
    setErrors({})
    setShowSummary(false)
    track('quote_form_step', { form_type: formType, step: step + 1, step_name: stepLabels[step], product_category: values.category })
    setDirection(1)
    setStep((s) => s + 1)
  }

  const back = () => {
    setErrors({})
    setShowSummary(false)
    setDirection(-1)
    setStep((s) => s - 1)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (step < stepLabels.length - 1) return next()
    const stepErrors = validateStep(step, values)
    if (Object.keys(stepErrors).length) return failStep(stepErrors)
    if (values.website) return // honeypot: silently drop bots

    setSubmitting(true)
    const attribution = getAttribution()
    const conversionEvent = (category?.conversionEvent ?? 'quote_request_general') as EventName
    const manufacturer = manufacturerBySlug(values.manufacturer)
    const resolvedFormType: FormType = formType

    const payload = {
      form_type: resolvedFormType,
      conversion_event: conversionEvent,
      submitted_at: new Date().toISOString(),
      page_url: window.location.href,
      product_category: category?.slug ?? 'not-sure',
      product_category_name: categoryName,
      manufacturer: manufacturer?.slug ?? (values.manufacturer || 'no-preference'),
      enquiry: {
        project_type: values.projectType,
        project_zip: values.zip,
        project_city_state: values.cityState,
        timeline: values.timeline,
        requirements: values.requirements,
        quantity: values.quantity,
        comments: values.comments,
        files: files.map((f) => ({ name: f.name, size_bytes: f.size, type: f.type || 'unknown' })),
      },
      contact: {
        name: values.name,
        company: values.company,
        email: values.email,
        phone: values.phone,
        role: values.role,
        consent: values.consent,
      },
      attribution,
    }

    window.setTimeout(() => {
      // Analytics events never include personal data
      const eventParams = {
        form_type: resolvedFormType,
        product_category: category?.slug ?? 'not-sure',
        manufacturer: payload.manufacturer,
        project_type: values.projectType,
        timeline: values.timeline || undefined,
        has_files: files.length > 0,
        traffic_source: attribution.last_touch.traffic_source,
        traffic_medium: attribution.last_touch.traffic_medium,
        utm_campaign: attribution.last_touch.utm_campaign || undefined,
      }
      track(conversionEvent, eventParams)
      track('generate_lead', { ...eventParams, lead_event: conversionEvent })
      try {
        sessionStorage.removeItem(storageKey)
      } catch {
        /* ignore */
      }
      setSubmitting(false)
      setSubmitted(payload)
    }, SUBMIT_DELAY_MS)
  }

  const reset = () => {
    setValues({ ...emptyValues, ...(lockedCategory ? { category: lockedCategory } : {}) })
    setFiles([])
    setStep(0)
    setErrors({})
    setShowSummary(false)
    setSubmitted(null)
    started.current = false
  }

  if (submitted) {
    return (
      <QuoteConfirmation
        firstName={values.name.trim().split(/\s+/)[0] ?? ''}
        categoryName={categoryName}
        categorySlug={category?.slug}
        payload={submitted}
        onReset={reset}
      />
    )
  }

  const errorEntries = Object.entries(errors).filter(([, v]) => Boolean(v)) as [keyof QuoteValues, string][]
  const slide = reduce ? 0 : 24

  return (
    <form onSubmit={onSubmit} noValidate aria-label={`${categoryName} quote request`} className="flex flex-col gap-8">
      <QuoteProgress step={step} />

      {showSummary && errorEntries.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="border-l-[3px] border-error bg-error/[0.06] px-4 py-3 text-sm focus:outline-none"
        >
          <p className="font-semibold text-error">
            Please check {errorEntries.length === 1 ? 'this field' : `these ${errorEntries.length} fields`}:
          </p>
          <ul className="mt-1.5 space-y-0.5">
            {errorEntries.map(([key]) => (
              <li key={key}>
                <a href={`#${fid(key)}`} className="text-ink underline underline-offset-2 hover:text-error">
                  {fieldLabels[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.fieldset
          key={step}
          custom={direction}
          initial={{ opacity: 0, x: direction * slide }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -slide, transition: { duration: 0.15 } }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="min-w-0"
        >
          <legend className="sr-only">{stepLabels[step]}</legend>
          <h3 ref={stepHeadingRef} tabIndex={-1} className="mb-6 font-display text-xl font-semibold focus:outline-none">
            {step === 0 && 'Tell us about the project'}
            {step === 1 && 'What do you need?'}
            {step === 2 && 'Where should we send the quote?'}
          </h3>

          {step === 0 && (
            <div className="grid gap-5 sm:grid-cols-2">
              {categoryLocked && category ? (
                <div className="sm:col-span-2">
                  <p className="mb-2 text-sm font-semibold">Product category</p>
                  <div className="flex min-h-12 items-center justify-between gap-3 border border-ink/15 bg-paper/60 px-3.5">
                    <span className="flex items-center gap-2.5 font-medium">
                      <Lock aria-hidden className="size-3.5 text-signal-700" />
                      {category.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCategoryLocked(false)}
                      className="flex min-h-10 items-center gap-1.5 text-sm font-semibold text-signal-700 hover:underline"
                    >
                      <Pencil aria-hidden className="size-3.5" /> Change
                    </button>
                  </div>
                  <input type="hidden" name="category" value={values.category} />
                </div>
              ) : (
                <SelectField
                  id={fid('category')}
                  label="Product category"
                  required
                  shellClassName="sm:col-span-2"
                  value={values.category}
                  onChange={(e) => set('category', e.target.value)}
                  error={errors.category}
                  options={[
                    ...categories.map((c) => ({ value: c.slug, label: c.name })),
                    { value: NOT_SURE, label: 'Not sure yet, I need advice' },
                  ]}
                />
              )}
              <SelectField
                id={fid('manufacturer')}
                label="Preferred manufacturer"
                shellClassName="sm:col-span-2"
                value={values.manufacturer}
                onChange={(e) => set('manufacturer', e.target.value)}
                error={errors.manufacturer}
                placeholder="Any manufacturer"
                options={manufacturerOptions}
                hint={
                  manufacturerBySlug(values.manufacturer)?.tbc ? (
                    <TbcTag q="Q2" label="Manufacturer name TBC" />
                  ) : undefined
                }
              />
              <SelectField
                id={fid('projectType')}
                label="Project type"
                required
                value={values.projectType}
                onChange={(e) => set('projectType', e.target.value)}
                error={errors.projectType}
                options={projectTypes}
              />
              <SelectField
                id={fid('timeline')}
                label="Timeline"
                value={values.timeline}
                onChange={(e) => set('timeline', e.target.value)}
                error={errors.timeline}
                options={timelines}
              />
              <TextField
                id={fid('zip')}
                label="Project ZIP code"
                required
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={values.zip}
                onChange={(e) => set('zip', e.target.value.replace(/\D/g, ''))}
                error={errors.zip}
                hint="Where the materials will be delivered."
              />
              <TextField
                id={fid('cityState')}
                label="City and state"
                autoComplete="address-level2"
                value={values.cityState}
                onChange={(e) => set('cityState', e.target.value)}
                error={errors.cityState}
                placeholder="e.g. Columbus, OH"
              />
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-5">
              <TextAreaField
                id={fid('requirements')}
                label="Project requirements"
                required
                rows={4}
                value={values.requirements}
                onChange={(e) => set('requirements', e.target.value)}
                error={errors.requirements}
                hint={category ? `Helpful: ${category.requirementsHint}.` : 'Describe the building, the systems you are considering and any spec requirements.'}
              />
              <TextField
                id={fid('quantity')}
                label="Estimated quantity or scope"
                value={values.quantity}
                onChange={(e) => set('quantity', e.target.value)}
                error={errors.quantity}
                placeholder="e.g. 12,000 sq ft of wall panel"
              />
              <FileDrop files={files} onChange={setFiles} category={values.category} />
              {showComments ? (
                <TextAreaField
                  id={fid('comments')}
                  label="Additional comments"
                  rows={3}
                  value={values.comments}
                  onChange={(e) => set('comments', e.target.value)}
                  error={errors.comments}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setShowComments(true)}
                  className="self-start text-sm font-semibold text-signal-700 underline-offset-4 hover:underline"
                >
                  + Add a comment
                </button>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id={fid('name')}
                label="Full name"
                required
                autoComplete="name"
                value={values.name}
                onChange={(e) => set('name', e.target.value)}
                error={errors.name}
              />
              <TextField
                id={fid('company')}
                label="Company"
                required
                autoComplete="organization"
                value={values.company}
                onChange={(e) => set('company', e.target.value)}
                error={errors.company}
              />
              <TextField
                id={fid('email')}
                label="Business email"
                required
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => set('email', e.target.value)}
                error={errors.email}
                hint={
                  isFreeEmail(values.email)
                    ? 'A personal email is fine. A company email helps us find your account faster.'
                    : undefined
                }
              />
              <TextField
                id={fid('phone')}
                label="Phone"
                required
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => set('phone', e.target.value)}
                error={errors.phone}
              />
              <SelectField
                id={fid('role')}
                label="Your role"
                shellClassName="sm:col-span-2"
                value={values.role}
                onChange={(e) => set('role', e.target.value)}
                error={errors.role}
                options={roles}
              />
              <div className="sm:col-span-2">
                <label htmlFor={fid('consent')} className="flex cursor-pointer items-start gap-3 text-sm">
                  <input
                    id={fid('consent')}
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => set('consent', e.target.checked)}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={errors.consent ? `${fid('consent')}-error` : undefined}
                    className="mt-0.5 size-5 shrink-0 cursor-pointer accent-ink"
                  />
                  <span className="text-steel">
                    You can contact me about this request by email or phone.{' '}
                    <span className="whitespace-nowrap">
                      <TbcTag q="Q20" label="Wording TBC" />
                    </span>
                  </span>
                </label>
                {errors.consent && (
                  <p id={`${fid('consent')}-error`} className="mt-1.5 text-[0.8125rem] font-medium text-error">
                    {errors.consent}
                  </p>
                )}
              </div>
              {/* Honeypot: hidden from people, often filled by bots */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor={fid('website')}>Website</label>
                <input
                  id={fid('website')}
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
                />
              </div>
            </div>
          )}
        </motion.fieldset>
      </AnimatePresence>

      <div className="flex flex-col-reverse gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={back}
            className="flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-steel hover:text-ink"
          >
            <ArrowLeft aria-hidden className="size-4" /> Back
          </button>
        ) : (
          <p className="text-xs text-steel">
            Takes about 2 minutes. <span className="text-signal-700">*</span> Required
          </p>
        )}
        {step < stepLabels.length - 1 ? (
          <Button type="submit" arrow className="w-full sm:w-auto">
            Continue to {stepLabels[step + 1]?.toLowerCase()}
          </Button>
        ) : (
          <Button
            type="submit"
            arrow={!submitting}
            disabled={submitting}
            className="w-full sm:w-auto"
            icon={submitting ? <Loader2 aria-hidden className="size-4 animate-spin" /> : undefined}
          >
            {submitting ? 'Preparing…' : 'Send quote request'}
          </Button>
        )}
      </div>
    </form>
  )
}
