import { Link, useLocation, useParams } from 'react-router'
import { ArrowUpRight, ChevronRight, Construction } from 'lucide-react'
import { categories, categoryBySlug } from '@/content/categories'
import { manufacturerBySlug, manufacturers } from '@/content/manufacturers'
import { audiences } from '@/content/site'
import { Seo } from '@/components/ui/Seo'
import { ResponsiveImg } from '@/components/ui/ResponsiveImg'
import { TbcTag } from '@/components/ui/TbcTag'
import { QuoteSection } from '@/components/home/QuoteSection'
import type { Category, Manufacturer } from '@/content/types'
import { NotFoundPage } from './NotFoundPage'

type Kind = 'category' | 'manufacturer' | 'audience' | 'static'

interface Props {
  kind: Kind
  /** For static pages */
  title?: string
  description?: string
}

const Crumbs = ({ trail }: { trail: { label: string; to?: string }[] }) => (
  <nav aria-label="Breadcrumb">
    <ol className="flex flex-wrap items-center gap-1.5 text-sm text-steel">
      {trail.map((c, i) => (
        <li key={c.label} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight aria-hidden className="size-3.5 text-steel" />}
          {c.to ? (
            <Link to={c.to} className="hover:text-ink">
              {c.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-ink">
              {c.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
)

const PhaseNotice = () => (
  <div className="flex items-start gap-3 border border-dashed border-signal-700/50 bg-paper-200 px-4 py-3 text-sm">
    <Construction aria-hidden className="mt-0.5 size-4 shrink-0 text-signal-700" />
    <p>
      <strong>Placeholder page.</strong> The full design for this page comes in Phase 4, after the homepage direction
      is approved. Links and the quote form already work.
    </p>
  </div>
)

/**
 * Lightweight stand-in for inner pages until Phase 4. Uses the real content
 * model, so routes, links, breadcrumbs and category-aware forms all work now.
 */
export const PlannedPage = ({ kind, title, description }: Props) => {
  const { slug = '' } = useParams()
  const { pathname } = useLocation()

  let category: Category | undefined
  let manufacturer: Manufacturer | undefined
  let heading = title ?? ''
  let summary = description ?? ''
  const trail: { label: string; to?: string }[] = [{ label: 'Home', to: '/' }]

  if (kind === 'category') {
    category = categoryBySlug(slug)
    if (!category) return <NotFoundPage />
    heading = category.name
    summary = category.summary
    trail.push({ label: 'Products', to: '/products' }, { label: category.name })
  } else if (kind === 'manufacturer') {
    manufacturer = manufacturerBySlug(slug)
    if (!manufacturer) return <NotFoundPage />
    heading = manufacturer.name
    summary = manufacturer.knownFor
    trail.push({ label: 'Manufacturers', to: '/manufacturers' }, { label: manufacturer.name })
  } else if (kind === 'audience') {
    const audience = audiences.find((a) => a.slug === slug)
    if (!audience) return <NotFoundPage />
    heading = audience.name
    summary = audience.summary
    trail.push({ label: 'Who We Serve', to: '/who-we-serve' }, { label: audience.name })
  } else {
    trail.push({ label: heading })
  }

  const seoTitle = category
    ? `${category.name} | Commercial Supplier | Blackforest Supply`
    : `${heading} | Blackforest Supply`

  const listing =
    pathname === '/products'
      ? categories.map((c) => ({ label: c.name, to: `/products/${c.slug}`, note: c.summary }))
      : pathname === '/manufacturers'
        ? manufacturers.map((m) => ({ label: m.name, to: `/manufacturers/${m.slug}`, note: m.knownFor }))
        : pathname === '/who-we-serve'
          ? audiences.map((a) => ({ label: a.name, to: `/who-we-serve/${a.slug}`, note: a.summary }))
          : []

  return (
    <>
      <Seo title={seoTitle} description={summary} path={pathname} />
      <section className="bg-paper pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="container-site">
          <Crumbs trail={trail} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {category && <p className="eyebrow tabular text-signal-700">Sheet {category.sheet}</p>}
              <h1 className="mt-3 text-h1">{heading}</h1>
              <p className="mt-6 max-w-[52ch] text-lead text-steel">{summary}</p>
              {manufacturer?.tbc && <TbcTag q={manufacturer.tbc} label="Manufacturer name TBC" className="mt-4" />}

              {category && (
                <dl className="mt-10 grid gap-8 sm:grid-cols-2">
                  <div>
                    <dt className="eyebrow text-steel">Typical applications</dt>
                    <dd className="mt-3">
                      <ul className="space-y-1.5">
                        {category.applications.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-steel">Manufacturers</dt>
                    <dd className="mt-3">
                      <ul className="space-y-1.5">
                        {category.manufacturers.map((s) => {
                          const m = manufacturerBySlug(s)
                          return m ? (
                            <li key={s}>
                              <Link to={`/manufacturers/${s}`} className="font-medium text-signal-700 hover:underline">
                                {m.name}
                              </Link>
                            </li>
                          ) : null
                        })}
                      </ul>
                      <TbcTag q="Q8" label="Product lines TBC" className="mt-3" />
                    </dd>
                  </div>
                </dl>
              )}

              {manufacturer && (
                <div className="mt-10">
                  <p className="eyebrow text-steel">Categories</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {manufacturer.categories.map((s) => {
                      const c = categoryBySlug(s)
                      return c ? (
                        <li key={s}>
                          <Link
                            to={`/products/${s}`}
                            className="inline-flex min-h-10 items-center border border-ink/20 bg-white px-3 text-sm hover:border-signal-700 hover:text-signal-700"
                          >
                            {c.name}
                          </Link>
                        </li>
                      ) : null
                    })}
                  </ul>
                </div>
              )}

              {listing.length > 0 && (
                <ul className="mt-10 border-t border-ink/15">
                  {listing.map((l) => (
                    <li key={l.to} className="border-b border-ink/15">
                      <Link to={l.to} className="group flex items-start justify-between gap-4 py-5">
                        <span>
                          <span className="font-display text-xl font-bold group-hover:text-signal-700">{l.label}</span>
                          <span className="mt-1 block text-sm text-steel">{l.note}</span>
                        </span>
                        <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-ink/30 group-hover:text-signal-700" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-10">
                <PhaseNotice />
              </div>
            </div>

            {category && (
              <div className="lg:col-span-5">
                <div className="aspect-[4/5] overflow-hidden">
                  <ResponsiveImg image={category.image} sizes="(min-width: 1024px) 40vw, 100vw" priority />
                </div>
                <p className="mt-2 text-xs text-steel">Image for illustration only.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <QuoteSection
        formType={category ? 'category_quote' : manufacturer ? 'manufacturer_quote' : 'general_quote'}
        lockedCategory={category?.slug}
        defaultManufacturer={manufacturer?.slug}
        draftKey={pathname}
        title={
          category
            ? `Get pricing for ${category.name.toLowerCase()}.`
            : manufacturer
              ? `Request ${manufacturer.name} pricing.`
              : 'Request a project quote.'
        }
      />
    </>
  )
}
