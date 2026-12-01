import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { manufacturers } from '@/content/manufacturers'
import { categoryBySlug } from '@/content/categories'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { TbcTag } from '@/components/ui/TbcTag'
import { track } from '@/lib/analytics'
import { useQuoteCta } from '@/lib/useQuoteCta'

/**
 * Manufacturers as text wordmarks (no logos until permission is confirmed, Q8).
 */
export const ManufacturerSection = () => {
  const quote = useQuoteCta()
  return (
    <section aria-labelledby="mfr-title" className="seam-texture-light bg-paper-200 py-24 lg:py-36">
      <div className="container-site">
        <SectionHeading
          id="mfr-title"
          index="A3"
          eyebrow="Manufacturers"
          title="Systems from the names in your spec."
          intro="Searching for a brand you have been asked to use? Start with the manufacturer, and we will price their system for your project."
          aside={<TbcTag q="Q8" label="Manufacturer relationships TBC" className="self-start" />}
        />

        <RevealGroup as="ul" className="mt-14 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:mt-20 xl:grid-cols-4">
          {manufacturers.map((m) => (
            <RevealItem as="li" key={m.slug} className="flex flex-col bg-paper p-7 lg:p-8">
              <div className="flex min-h-[4.5rem] items-start justify-between gap-3">
                <h3 className="font-display text-[1.75rem] leading-none font-extrabold tracking-tight">
                  <Link
                    to={`/manufacturers/${m.slug}`}
                    onClick={() => track('nav_click', { nav_location: 'manufacturer_grid', nav_label: m.name })}
                    className="hover:text-brass-700"
                  >
                    {m.name}
                  </Link>
                </h3>
                {m.tbc && <TbcTag q={m.tbc} label="Name TBC" />}
              </div>
              <p className="mt-4 text-[0.9375rem] text-steel">{m.knownFor}</p>

              <p className="eyebrow mt-8 text-[0.6875rem] text-steel/80">Categories</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {m.categories.map((slug) => {
                  const c = categoryBySlug(slug)
                  return c ? (
                    <li key={slug}>
                      <Link
                        to={`/products/${slug}`}
                        className="inline-flex min-h-8 items-center border border-ink/15 bg-white px-2.5 text-xs font-medium text-ink/80 transition-colors hover:border-brass-700 hover:text-brass-700"
                      >
                        {c.shortName}
                      </Link>
                    </li>
                  ) : null
                })}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-10">
                <button
                  type="button"
                  onClick={() => quote({ location: 'manufacturer_grid', manufacturer: m.slug })}
                  className="flex min-h-11 items-center justify-between border-t border-ink/15 pt-4 text-left text-sm font-semibold text-ink transition-colors hover:text-brass-700"
                >
                  Request {m.name} pricing
                  <ArrowUpRight aria-hidden className="size-4" />
                </button>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
