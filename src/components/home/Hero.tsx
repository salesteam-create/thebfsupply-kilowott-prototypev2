import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { categories } from '@/content/categories'
import { manufacturers } from '@/content/manufacturers'
import { Button } from '@/components/ui/Button'
import { TbcTag } from '@/components/ui/TbcTag'
import { Marquee } from '@/components/ui/motion/Marquee'
import { PanelBundle } from '@/components/hero3d/PanelBundle'
import { EASE_OUT } from '@/lib/motion'
import { track } from '@/lib/analytics'
import { useQuoteCta } from '@/lib/useQuoteCta'

const lines: { text: string; tone: 'ink' | 'mute' }[] = [
  { text: 'The distributor', tone: 'ink' },
  { text: 'behind the', tone: 'ink' },
  { text: 'building envelope', tone: 'mute' },
]

const legend = [
  { n: '01', label: 'Profiles' },
  { n: '02', label: 'Finishes' },
  { n: '03', label: 'Delivered' },
]

/**
 * Hero: light concrete surface, construction grid, two-tone condensed headline
 * and the 3D panel bundle. On large screens the section is taller than the
 * viewport and its content is sticky, so the bundle animates over the first
 * part of the scroll (normal scrolling, no hijacking).
 */
export const Hero = () => {
  const reduce = useReducedMotion()
  // Line-mask animation on large screens only: on phones the headline is the
  // largest element, and hiding it would delay Largest Contentful Paint.
  const [animateLines] = useState(() => !window.matchMedia('(max-width: 1023px)').matches)
  const quote = useQuoteCta()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  // Headline drifts up and fades slightly as the bundle comes apart
  const textY = useTransform(scrollYProgress, [0, 0.6], ['0%', '-12%'])
  const labelOpacity = useTransform(scrollYProgress, [0.05, 0.3], [1, 0])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative bg-paper text-ink lg:h-[150svh]"
    >
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0">
        <div className="container-site h-full" />
      </div>

      <div className="relative lg:sticky lg:top-0 lg:h-[100svh] lg:min-h-[44rem] lg:overflow-hidden">
        <div className="container-site relative flex h-full flex-col pt-24 pb-6 lg:pt-28">
          {/* Technical header row */}
          <motion.div
            className="flex items-center justify-between gap-4 border-b border-ink/15 pb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden className="size-2 bg-signal" />
              <span>/ 00</span>
              <span className="text-steel">Commercial exterior systems distributor</span>
            </p>
            <p aria-hidden className="eyebrow hidden text-steel sm:block">
              Sheet A0 · Rev 0.3
            </p>
          </motion.div>

          <div className="relative grid flex-1 items-center gap-6 lg:grid-cols-12">
            {/* Copy */}
            <motion.div className="relative z-10 py-8 lg:col-span-8 lg:py-0 xl:col-span-7" style={reduce ? undefined : { y: textY }}>
              <h1 id="hero-title" className="text-[clamp(3rem,0.9rem+5.6vw,7rem)] leading-[0.86] tracking-[-0.015em]">
                {lines.map((l, i) => (
                  <span key={l.text} className="block overflow-hidden pb-[0.04em]">
                    <motion.span
                      className={l.tone === 'mute' ? 'block text-mute' : 'block'}
                      initial={reduce || !animateLines ? false : { y: '102%' }}
                      animate={reduce || !animateLines ? undefined : { y: '0%' }}
                      transition={{ duration: 0.95, delay: 0.25 + i * 0.1, ease: EASE_OUT }}
                    >
                      {l.text}
                      {i === lines.length - 1 && <span className="text-signal">.</span>}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.div
                initial={reduce || !animateLines ? false : { opacity: 0, y: 14 }}
                animate={reduce || !animateLines ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7, ease: EASE_OUT }}
                className="mt-7 flex max-w-[34rem] flex-col gap-6"
              >
                <p className="text-lead text-steel">
                  Metal wall panels, insulated metal panels, metal roofing and snow retention systems for commercial
                  contractors. Send your drawings. Get a project quote.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" arrow onClick={() => quote({ location: 'hero' })}>
                    Request a quote
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => {
                      track('cta_click', { cta: 'browse_products', cta_location: 'hero' })
                      document.getElementById('products')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
                    }}
                    icon={<ArrowDown aria-hidden className="size-4" />}
                  >
                    Products
                  </Button>
                </div>
              </motion.div>

              <nav aria-label="Jump to a product category" className="mt-8">
                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link
                        to={`/products/${c.slug}`}
                        onClick={() => track('nav_click', { nav_location: 'hero_chips', nav_label: c.name })}
                        className="eyebrow inline-flex min-h-9 items-center gap-1.5 text-ink/70 transition-colors hover:text-signal-700"
                      >
                        <span className="text-steel">{c.sheet}</span> {c.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </motion.div>

            {/* 3D object */}
            <div className="relative -mx-5 h-[22rem] sm:mx-0 sm:h-[30rem] lg:absolute lg:inset-y-0 lg:right-[-3%] lg:h-auto lg:w-[54%]">
              <PanelBundle progress={scrollYProgress} className="absolute inset-0" />
              {/* Figure legend */}
              <motion.ul
                aria-hidden
                className="pointer-events-none absolute top-8 right-5 hidden flex-col gap-2 sm:right-0 md:flex lg:right-[8%]"
                style={reduce ? undefined : { opacity: labelOpacity }}
              >
                {legend.map((c) => (
                  <li key={c.n} className="eyebrow flex items-center justify-end gap-2">
                    <span className="text-steel">{c.label}</span>
                    <span className="flex size-5 items-center justify-center border border-ink/40 text-[0.625rem]">
                      {c.n}
                    </span>
                  </li>
                ))}
              </motion.ul>
              <p aria-hidden className="eyebrow absolute right-5 bottom-2 text-steel sm:right-0 lg:right-[8%] lg:bottom-6">
                Fig. 01 / Panel bundle, ready to ship
              </p>
              <span aria-hidden className="mono absolute top-2 left-5 text-ink/30 sm:left-0">
                +
              </span>
              <span aria-hidden className="mono absolute top-2 right-5 text-ink/30 sm:right-0 lg:right-[8%]">
                +
              </span>
            </div>
          </div>

          {/* Manufacturer ticker */}
          <div className="relative z-10 mt-6 flex flex-col gap-3 border-t border-ink/15 pt-4 sm:flex-row sm:items-center sm:gap-6">
            <p className="eyebrow shrink-0 text-steel">Systems from</p>
            <Marquee label="Manufacturers" speed={32} className="min-w-0 flex-1 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
              {manufacturers.map((m) => (
                <Link
                  key={m.slug}
                  to={`/manufacturers/${m.slug}`}
                  onClick={() => track('nav_click', { nav_location: 'hero_manufacturers', nav_label: m.name })}
                  className="display mx-6 flex items-center gap-6 text-[1.75rem] leading-none whitespace-nowrap text-ink transition-colors hover:text-signal-700"
                >
                  {m.name}
                  {m.tbc && <span className="eyebrow text-signal-700">TBC</span>}
                  <span aria-hidden className="mono text-base text-signal">
                    +
                  </span>
                </Link>
              ))}
            </Marquee>
            <TbcTag q="Q8" label="Relationships TBC" className="self-start sm:self-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
