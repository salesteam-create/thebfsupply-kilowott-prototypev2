import { Link } from 'react-router'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { categories } from '@/content/categories'
import { manufacturers } from '@/content/manufacturers'
import { Button } from '@/components/ui/Button'
import { ResponsiveImg } from '@/components/ui/ResponsiveImg'
import { TbcTag } from '@/components/ui/TbcTag'
import { EASE_OUT } from '@/lib/motion'
import { track } from '@/lib/analytics'
import { useQuoteCta } from '@/lib/useQuoteCta'

const headline: { text: string; accent?: string }[] = [
  { text: 'The distributor behind' },
  { text: 'the ', accent: 'building envelope.' },
]
const SEAMS = 8

export const Hero = () => {
  const reduce = useReducedMotion()
  const quote = useQuoteCta()

  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-ink text-paper">
      {/* Image */}
      <motion.div
        className="absolute inset-0 -z-20"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08, clipPath: 'inset(12% 0 0 0)' }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 1.4, ease: EASE_OUT }}
      >
        <ResponsiveImg
          priority
          large
          sizes="100vw"
          image={{
            base: '/images/hero-standing-seam',
            alt: 'Standing seam metal roofs on a modern commercial building under a cloudy sky',
            ratio: 1.5,
          }}
          className="object-[70%_40%] grayscale-[35%]"
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(20_20_18/0.94)_0%,rgb(20_20_18/0.78)_42%,rgb(20_20_18/0.25)_75%,rgb(20_20_18/0.35)_100%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink to-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/45 md:hidden" />

      {/* Standing-seam hairlines */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        <div className="container-site flex h-full justify-between">
          {Array.from({ length: SEAMS + 1 }).map((_, i) => (
            <motion.span
              key={i}
              className="block h-full w-px origin-top bg-paper/[0.07]"
              initial={reduce ? { opacity: 0 } : { scaleY: 0 }}
              animate={reduce ? { opacity: 1 } : { scaleY: 1 }}
              transition={{ duration: 1.1, delay: 0.2 + i * 0.04, ease: EASE_OUT }}
            />
          ))}
        </div>
      </div>

      <div className="container-site flex min-h-[100svh] flex-col pt-28 pb-7 lg:min-h-[44rem] lg:pt-32">
        <div className="flex flex-1 flex-col justify-center">
          <motion.p
            className="eyebrow flex items-center gap-3 text-brass"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span aria-hidden className="h-px w-8 bg-brass" />
            Commercial exterior systems distributor
          </motion.p>

          <h1 id="hero-title" className="mt-6 font-display text-display font-extrabold">
            {headline.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={reduce ? { opacity: 0 } : { y: '105%' }}
                  animate={reduce ? { opacity: 1 } : { y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.35 + i * 0.09, ease: EASE_OUT }}
                >
                  {line.text}
                  {line.accent && <span className="text-brass">{line.accent}</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE_OUT }}
          >
            <p className="mt-6 max-w-[46rem] text-lead text-paper/80">
              Metal wall panels, insulated metal panels, metal roofing and snow retention systems for commercial
              contractors. Send your drawings and get a project quote from the manufacturers that fit your spec.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button tone="dark" size="lg" arrow onClick={() => quote({ location: 'hero' })}>
                Request a quote
              </Button>
              <Button
                tone="dark"
                variant="secondary"
                size="lg"
                onClick={() => {
                  track('cta_click', { cta: 'browse_products', cta_location: 'hero' })
                  document.getElementById('products')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
                }}
                icon={<ArrowDown aria-hidden className="size-4" />}
              >
                Browse products
              </Button>
            </div>

            <nav aria-label="Jump to a product category" className="mt-8">
              <p className="eyebrow text-paper/50">I need</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`/products/${c.slug}`}
                      onClick={() => track('nav_click', { nav_location: 'hero_chips', nav_label: c.name })}
                      className="inline-flex min-h-10 items-center border border-paper/20 bg-ink/40 px-3.5 text-sm text-paper/85 backdrop-blur-sm transition-colors hover:border-brass hover:text-brass"
                    >
                      {c.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        </div>

        {/* Manufacturer strip */}
        <motion.div
          className="mt-10 border-t border-paper/15 pt-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.05 }}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
            <p className="eyebrow shrink-0 text-paper/50">Systems from</p>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {manufacturers.map((m) => (
                <li key={m.slug} className="flex items-center gap-2">
                  <Link
                    to={`/manufacturers/${m.slug}`}
                    onClick={() => track('nav_click', { nav_location: 'hero_manufacturers', nav_label: m.name })}
                    className="group inline-flex items-center gap-1 font-display text-lg font-bold tracking-tight text-paper/85 transition-colors hover:text-brass"
                  >
                    {m.name}
                    <ArrowUpRight aria-hidden className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                  {m.tbc && <TbcTag q={m.tbc} tone="dark" label="TBC" />}
                </li>
              ))}
            </ul>
            <TbcTag q="Q8" tone="dark" label="Relationships TBC" className="lg:ml-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
