import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '@/content/categories'
import { manufacturerBySlug } from '@/content/manufacturers'
import { ResponsiveImg } from '@/components/ui/ResponsiveImg'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { TbcTag } from '@/components/ui/TbcTag'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import { track } from '@/lib/analytics'

/**
 * Product categories presented as a drawing sheet index. On desktop the image
 * panel follows the hovered or focused row.
 */
export const ProductIndex = () => {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const current = categories[active] ?? categories[0]!

  return (
    <section id="products" aria-labelledby="products-title" className="bg-paper pb-24 lg:pb-36">
      <div className="container-site">
        <SectionHeading
          id="products-title"
          index="A2"
          eyebrow="Product index"
          title="Five system categories. One supplier for the envelope."
          intro="Start with the category. Each page covers applications, profiles and the manufacturers we can source, with a quote form for that system."
        />

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Index header row */}
          <div className="lg:col-span-7">
            <div
              aria-hidden
              className="eyebrow hidden grid-cols-[3.5rem_1fr_11rem] gap-4 border-b border-ink pb-3 text-[0.6875rem] text-steel md:grid"
            >
              <span>Sheet</span>
              <span>System</span>
              <span>Manufacturers</span>
            </div>
            <RevealGroup as="ol" gap={0.06}>
              {categories.map((c, i) => (
                <RevealItem as="li" key={c.slug}>
                  <Link
                    to={`/products/${c.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => track('nav_click', { nav_location: 'product_index', nav_label: c.name })}
                    className="group grid grid-cols-[2.75rem_1fr_auto] items-start gap-x-4 gap-y-3 border-b border-ink/15 py-6 transition-colors md:grid-cols-[3.5rem_1fr_11rem] md:py-7"
                  >
                    <span
                      className={cn(
                        'eyebrow tabular pt-2 transition-colors',
                        active === i ? 'text-brass-700' : 'text-steel/70',
                      )}
                    >
                      {c.sheet}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-3 font-display text-[1.625rem] leading-tight font-bold tracking-tight sm:text-[2rem]">
                        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_2px] group-focus-visible:bg-[length:100%_2px]">
                          {c.name}
                        </span>
                      </span>
                      <span className="mt-2 block max-w-[46ch] text-[0.9375rem] leading-relaxed text-steel">
                        {c.summary}
                      </span>
                      {/* Mobile image */}
                      <span className="mt-5 block aspect-[16/10] overflow-hidden lg:hidden">
                        <ResponsiveImg image={c.image} sizes="(min-width: 768px) 60vw, 90vw" />
                      </span>
                    </span>
                    <span className="hidden flex-col gap-1 pt-2 text-sm text-ink/80 md:flex">
                      {c.manufacturers.map((slug) => (
                        <span key={slug}>{manufacturerBySlug(slug)?.name}</span>
                      ))}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="col-start-3 row-start-1 mt-2 size-5 text-ink/30 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass-700 md:hidden"
                    />
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-steel">
              Category to manufacturer links are a draft.
              <TbcTag q="Q8" label="Product lines TBC" />
            </div>
          </div>

          {/* Desktop sticky preview */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={current.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                  >
                    <ResponsiveImg image={current.image} sizes="40vw" />
                  </motion.div>
                </AnimatePresence>
                <div className="on-dark absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/85 to-transparent p-6 pt-20 text-paper">
                  <div>
                    <p className="eyebrow tabular text-brass">Sheet {current.sheet}</p>
                    <p className="mt-1 font-display text-xl font-bold">{current.name}</p>
                  </div>
                  <p className="max-w-[16rem] text-right text-xs text-paper/70">
                    {current.applications.slice(0, 3).join(' · ')}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs text-steel">Image for illustration only. Not a specific manufacturer product.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
