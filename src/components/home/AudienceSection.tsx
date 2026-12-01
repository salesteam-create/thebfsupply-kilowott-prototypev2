import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { audiences } from '@/content/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { track } from '@/lib/analytics'

export const AudienceSection = () => (
  <section aria-labelledby="audience-title" className="border-t border-ink/10 bg-paper py-24 lg:py-32">
    <div className="container-site">
      <SectionHeading
        id="audience-title"
        index="A6"
        eyebrow="Who we serve"
        title="Built for the people who build."
      />
      <RevealGroup as="ul" className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-20 lg:gap-8">
        {audiences.map((a, i) => (
          <RevealItem as="li" key={a.slug}>
            <Link
              to={`/who-we-serve/${a.slug}`}
              onClick={() => track('nav_click', { nav_location: 'audience_section', nav_label: a.name })}
              className="group flex h-full flex-col border-t-2 border-ink pt-6 transition-colors hover:border-brass-700"
            >
              <span className="eyebrow tabular text-steel">0{i + 1}</span>
              <h3 className="mt-4 text-h3 font-bold">{a.name}</h3>
              <p className="mt-3 text-steel">{a.summary}</p>
              <ul className="mt-6 space-y-2 text-[0.9375rem]">
                {a.needs.map((n) => (
                  <li key={n} className="flex items-start gap-2.5">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-brass-700" strokeWidth={2.25} />
                    {n}
                  </li>
                ))}
              </ul>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brass-700">
                How we help
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  </section>
)
