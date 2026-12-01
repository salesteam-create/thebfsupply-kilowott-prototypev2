import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { audiences } from '@/content/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { track } from '@/lib/analytics'

/** Editorial split: sticky heading left, large audience rows right. */
export const AudienceSection = () => (
  <section aria-labelledby="audience-title" className="border-t border-ink/10 bg-paper py-24 lg:py-32">
    <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            layout="column"
            id="audience-title"
            index="A6"
            eyebrow="Who we serve"
            title={
              <>
                Built for the
                <br />
                <span className="text-mute">people who build.</span>
              </>
            }
            intro="Whether you are pricing a bid, ordering for a metal building or writing a spec, the starting point is the same: tell us the job."
          />
        </div>
      </div>

      <RevealGroup as="ol" className="border-t border-ink lg:col-span-8">
        {audiences.map((a, i) => (
          <RevealItem as="li" key={a.slug} className="border-b border-ink/15">
            <Link
              to={`/who-we-serve/${a.slug}`}
              onClick={() => track('nav_click', { nav_location: 'audience_section', nav_label: a.name })}
              className="group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 py-8 sm:grid-cols-[3.5rem_1fr_auto] lg:py-10"
            >
              <span className="eyebrow tabular pt-3 text-steel transition-colors group-hover:text-signal-700">
                0{i + 1}
              </span>
              <span>
                <h3 className="display text-[2.25rem] leading-[0.92] transition-colors group-hover:text-signal-700 sm:text-[3.25rem]">
                  {a.name}
                </h3>
                <p className="mt-3 max-w-[52ch] text-steel">{a.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink">
                  {a.needs.map((n) => (
                    <li key={n} className="flex items-center gap-2">
                      <span aria-hidden className="size-1.5 bg-signal" />
                      {n}
                    </li>
                  ))}
                </ul>
              </span>
              <ArrowUpRight
                aria-hidden
                className="mt-3 size-6 text-ink/30 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-700"
                strokeWidth={1.5}
              />
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  </section>
)
