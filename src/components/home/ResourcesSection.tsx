import { Link } from 'react-router'
import { ArrowUpRight, BookOpen, FileDown } from 'lucide-react'
import { resourceTeasers } from '@/content/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { ResponsiveImg } from '@/components/ui/ResponsiveImg'
import { TbcTag } from '@/components/ui/TbcTag'
import { ButtonLink } from '@/components/ui/Button'

export const ResourcesSection = () => (
  <section aria-labelledby="resources-title" className="bg-paper-200 py-24 lg:py-32">
    <div className="container-site">
      <SectionHeading
        id="resources-title"
        index="A7"
        eyebrow="Technical resources"
        title={
          <>
            Answers before
            <br />
            <span className="text-mute">you ask.</span>
          </>
        }
        intro="Guides, spec sheets and checklists for choosing and pricing exterior systems."
        aside={
          <ButtonLink to="/resources" variant="secondary" arrow className="self-start">
            All resources
          </ButtonLink>
        }
      />

      <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12">
        <Link
          to="/resources"
          className="group relative block min-h-80 overflow-hidden bg-ink lg:col-span-5"
          aria-label="Spec sheet library"
        >
          <ResponsiveImg
            image={{
              base: '/images/corrugated-texture',
              alt: '',
              ratio: 1,
            }}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="absolute inset-0 opacity-50 grayscale transition-transform duration-700 group-hover:scale-105"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
          <div className="on-dark relative flex h-full flex-col justify-between gap-12 p-8 text-paper">
            <FileDown aria-hidden className="size-7 text-signal" strokeWidth={1.5} />
            <div>
              <p className="eyebrow text-signal">Library</p>
              <p className="mt-2 font-display text-h3 font-bold">Spec sheets and product data</p>
              <p className="mt-2 max-w-[36ch] text-paper/70">
                Manufacturer data sheets, organised by category, ready for submittals.
              </p>
              <TbcTag q="Q9" tone="dark" label="Files to be supplied" className="mt-4" />
            </div>
          </div>
        </Link>

        <RevealGroup as="ul" className="grid gap-px border border-ink/10 bg-ink/10 lg:col-span-7">
          {resourceTeasers.map((r) => (
            <RevealItem as="li" key={r.title} className="bg-paper">
              <Link to="/resources" className="group flex h-full items-start gap-5 p-6 lg:p-7">
                <BookOpen aria-hidden className="mt-1 size-5 shrink-0 text-signal-700" strokeWidth={1.5} />
                <div className="flex-1">
                  <p className="eyebrow text-[0.6875rem] text-steel">
                    {r.type} · <span className="text-signal-700">Planned</span>
                  </p>
                  <h3 className="mt-2 font-display text-lg leading-snug font-bold group-hover:text-signal-700">
                    {r.title}
                  </h3>
                  <p className="mt-1.5 text-[0.9375rem] text-steel">{r.summary}</p>
                </div>
                <ArrowUpRight aria-hidden className="size-5 shrink-0 text-ink/30 group-hover:text-signal-700" />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  </section>
)
