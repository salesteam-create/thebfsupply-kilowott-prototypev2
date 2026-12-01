import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '@/content/categories'
import { manufacturerBySlug } from '@/content/manufacturers'
import type { Category } from '@/content/types'
import { ResponsiveImg } from '@/components/ui/ResponsiveImg'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { TbcTag } from '@/components/ui/TbcTag'
import { track } from '@/lib/analytics'
import { cn } from '@/lib/cn'

const CategoryCard = ({ c, className }: { c: Category; className?: string }) => (
  <Link
    to={`/products/${c.slug}`}
    onClick={() => track('nav_click', { nav_location: 'product_index', nav_label: c.name })}
    className={cn('group flex flex-col bg-paper-50', className)}
  >
    <div className="cut-corner-tl relative aspect-[4/3] overflow-hidden bg-ink [--cut:1.75rem] lg:aspect-auto lg:min-h-0 lg:flex-1">
      <ResponsiveImg
        image={c.image}
        sizes="(min-width: 1024px) 34vw, 92vw"
        className="grayscale-[30%] transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0"
      />
      <span className="display absolute top-4 right-5 text-[4.5rem] leading-none text-paper drop-shadow-[0_2px_12px_rgb(0_0_0/0.35)]">
        {c.sheet}
      </span>
    </div>
    <div className="flex flex-1 flex-col border-x border-b border-ink/15 p-6 lg:flex-none lg:p-7">
      <div className="flex items-start justify-between gap-4">
        <h3 className="display text-[2.25rem] leading-[0.92] lg:text-[2.5rem]">{c.name}</h3>
        <ArrowUpRight
          aria-hidden
          className="mt-1 size-6 shrink-0 text-ink/40 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-700"
          strokeWidth={1.5}
        />
      </div>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-steel">{c.summary}</p>
      <p className="eyebrow mt-auto pt-6 text-steel">
        {c.manufacturers.map((s) => manufacturerBySlug(s)?.name).join(' + ')}
      </p>
    </div>
  </Link>
)

/**
 * Desktop: the section pins and vertical scrolling slides the category cards
 * horizontally (scroll position is never taken over; it is a sticky layout).
 * Mobile, tablet and reduced motion: a normal vertical list.
 */
export const ProductIndex = () => {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 1024px)').matches)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const pinned = isDesktop && !reduce

  // Measure how far the track must travel, once the pinned track exists
  useLayoutEffect(() => {
    if (!pinned) return
    const measure = () => {
      const t = trackRef.current
      if (t) setDistance(Math.max(0, t.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned])
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(categories.length - 1, Math.floor(v * categories.length)))
  })

  const intro = (
    <div className="flex flex-col justify-between gap-10 lg:h-full lg:w-[30vw] lg:max-w-[30rem] lg:shrink-0 lg:pr-8">
      <SectionHeading
        layout="column"
        id="products-title"
        index="A2"
        eyebrow="Product index"
        title={
          <>
            Five systems.
            <br />
            <span className="text-mute">One supplier.</span>
          </>
        }
        intro="Start with the category. Each page covers system types, what to specify and the manufacturers we can source, with a quote form for that system."
      />
      <div className="hidden lg:block">
        <div className="flex items-baseline justify-between">
          <span className="display text-[3rem] leading-none tabular">
            0{active + 1}
            <span className="text-mute"> / 0{categories.length}</span>
          </span>
          <TbcTag q="Q8" label="Product lines TBC" />
        </div>
        <div className="mt-4 h-[3px] bg-ink/10">
          <motion.div className="h-full origin-left bg-signal" style={{ scaleX: bar }} />
        </div>
      </div>
    </div>
  )

  if (!pinned) {
    return (
      <section id="products" aria-labelledby="products-title" className="bg-paper py-24">
        <div className="container-site">
          {intro}
          <RevealGroup as="ul" className="mt-12 grid gap-6 md:grid-cols-2">
            {categories.map((c) => (
              <RevealItem as="li" key={c.slug}>
                <CategoryCard c={c} className="h-full" />
              </RevealItem>
            ))}
          </RevealGroup>
          <TbcTag q="Q8" label="Product lines TBC" className="mt-6" />
        </div>
      </section>
    )
  }

  return (
    <section
      ref={sectionRef}
      id="products"
      aria-labelledby="products-title"
      className="relative bg-paper"
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="relative flex h-[min(78svh,44rem)] items-stretch gap-6 pr-[8vw] pl-[max(3rem,calc((100vw-100rem)/2+4rem))]"
        >
          {intro}
          <ul className="flex gap-6">
            {categories.map((c) => (
              <li key={c.slug} className="flex w-[34vw] max-w-[34rem] min-w-[24rem]">
                <CategoryCard c={c} className="w-full" />
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
