import { FileText, Mail, Phone, Timer } from 'lucide-react'
import { site } from '@/content/site'
import { QuoteForm, type FormType } from '@/components/quote/QuoteForm'
import { Reveal } from '@/components/ui/Reveal'
import { TbcTag } from '@/components/ui/TbcTag'
import { track } from '@/lib/analytics'
import { QUOTE_ANCHOR_ID } from '@/lib/useQuoteCta'
import type { CategorySlug, ManufacturerSlug } from '@/content/types'

interface Props {
  formType?: FormType
  lockedCategory?: CategorySlug
  defaultManufacturer?: ManufacturerSlug
  draftKey?: string
  title?: string
  intro?: string
}

const nextSteps = [
  { icon: FileText, text: 'We review your scope and drawings.' },
  { icon: Timer, text: site.responseTime.text, tbc: site.responseTime.tbc },
  { icon: Mail, text: 'You get pricing, lead times and system options.' },
]

export const QuoteSection = ({
  formType = 'general_quote',
  lockedCategory,
  defaultManufacturer,
  draftKey = 'home',
  title = 'Request a project quote.',
  intro = 'Tell us what you are building. Partial information is fine: we will follow up on anything we need.',
}: Props) => (
  <section
    id={QUOTE_ANCHOR_ID}
    tabIndex={-1}
    aria-labelledby="quote-title"
    className="on-dark relative bg-ink text-paper focus:outline-none"
  >
    <div aria-hidden className="seam-texture absolute inset-0" />
    <div className="container-site relative grid gap-12 py-24 lg:grid-cols-12 lg:gap-16 lg:py-32">
      <Reveal className="lg:col-span-5">
        <p className="eyebrow flex items-center gap-4 text-signal">
          <span className="tabular">A8</span>
          <span className="text-paper/60">Request a quote</span>
        </p>
        <h2 id="quote-title" className="mt-8 text-h1">
          {title}
        </h2>
        <p className="mt-6 max-w-[40ch] text-lead text-paper/75">{intro}</p>

        <h3 className="eyebrow mt-12 text-paper/60">What happens next</h3>
        <ol className="mt-5 space-y-4">
          {nextSteps.map((s) => (
            <li key={s.text} className="flex items-start gap-4">
              <s.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-signal" strokeWidth={1.5} />
              <span className="text-paper/85">
                {s.text} {s.tbc && <TbcTag q={s.tbc} tone="dark" label="TBC" />}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-12 border-t border-paper/15 pt-6">
          <p className="text-sm text-paper/60">Prefer to talk?</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:gap-6">
            <a
              href={site.contact.phoneHref}
              onClick={() => track('phone_click', { link_location: 'quote_section' })}
              className="inline-flex min-h-11 items-center gap-2.5 font-semibold hover:text-signal"
            >
              <Phone aria-hidden className="size-4 text-signal" />
              <span className="tabular">{site.contact.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              onClick={() => track('email_click', { link_location: 'quote_section' })}
              className="inline-flex min-h-11 items-center gap-2.5 font-semibold hover:text-signal"
            >
              <Mail aria-hidden className="size-4 text-signal" />
              {site.contact.email}
            </a>
          </div>
          <TbcTag q={site.contact.tbc} tone="dark" label="Contact details TBC" className="mt-3" />
        </div>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-7">
        <div className="bg-white p-6 text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)] sm:p-8 lg:p-10">
          <QuoteForm
            key={draftKey}
            formType={formType}
            lockedCategory={lockedCategory}
            defaultManufacturer={defaultManufacturer}
            draftKey={draftKey}
          />
        </div>
      </Reveal>
    </div>
  </section>
)
