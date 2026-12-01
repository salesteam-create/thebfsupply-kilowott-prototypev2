import { Fragment } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { manufacturers } from '@/content/manufacturers'
import { categoryBySlug } from '@/content/categories'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { TbcTag } from '@/components/ui/TbcTag'
import { track } from '@/lib/analytics'
import { useQuoteCta } from '@/lib/useQuoteCta'

/**
 * Manufacturers set as type, separated by hairline column rules. Text wordmarks
 * only until logo permission is confirmed (Q8).
 */
export const ManufacturerSection = () => {
  const quote = useQuoteCta()
  return (
    <section aria-labelledby="mfr-title" className="bg-paper-200 py-24 lg:py-36">
      <div className="container-site">
        <SectionHeading
          layout="stacked"
          id="mfr-title"
          index="A3"
          eyebrow="Manufacturers"
          title={
            <>
              Systems from the names
              <br />
              <span className="text-mute">in your spec.</span>
            </>
          }
          intro="Searching for a brand you have been asked to use? Start with the manufacturer, and we will price their system for your project."
          aside={<TbcTag q="Q8" label="Manufacturer relationships TBC" className="self-start sm:self-end" />}
        />

        <RevealGroup
          as="ul"
          className="mt-16 grid border-t border-ink sm:grid-cols-2 lg:mt-20 xl:grid-cols-4"
        >
          {manufacturers.map((m, i) => (
            <RevealItem
              as="li"
              key={m.slug}
              className={[
                'flex flex-col border-b border-ink/15 py-10 sm:px-8 xl:border-b-0 xl:py-12',
                i % 2 === 1 ? 'sm:border-l sm:border-ink/15' : 'sm:pl-0',
                i > 0 ? 'xl:border-l xl:border-ink/15 xl:pl-8' : 'xl:pl-0',
              ].join(' ')}
            >
              <span className="eyebrow tabular text-steel">M{i + 1}</span>
              <h3 className="display mt-6 text-[2.75rem] leading-[0.9] lg:text-[3.25rem]">
                <Link
                  to={`/manufacturers/${m.slug}`}
                  onClick={() => track('nav_click', { nav_location: 'manufacturer_grid', nav_label: m.name })}
                  className="transition-colors hover:text-signal-700"
                >
                  {m.name}
                </Link>
              </h3>
              {m.tbc && <TbcTag q={m.tbc} label="Name TBC" className="mt-3 self-start" />}
              <p className="mt-5 max-w-[30ch] text-steel">{m.knownFor}</p>

              <p className="mt-6 text-sm">
                <span className="sr-only">Categories: </span>
                {m.categories.map((slug, j) => {
                  const c = categoryBySlug(slug)
                  return c ? (
                    <Fragment key={slug}>
                      {j > 0 && <span className="text-steel">, </span>}
                      <Link
                        to={`/products/${slug}`}
                        className="inline-block py-1.5 font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-signal-700 hover:decoration-signal-700"
                      >
                        {c.shortName}
                      </Link>
                    </Fragment>
                  ) : null
                })}
              </p>

              <button
                type="button"
                onClick={() => quote({ location: 'manufacturer_grid', manufacturer: m.slug })}
                className="group mt-auto flex min-h-11 items-center gap-2 self-start pt-8 text-sm font-semibold text-signal-700"
              >
                Request {m.name} pricing
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
