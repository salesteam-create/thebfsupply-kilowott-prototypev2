import { forwardRef } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MessageSquareText } from 'lucide-react'
import { categories } from '@/content/categories'
import { manufacturers } from '@/content/manufacturers'
import { categoryBySlug } from '@/content/categories'
import { TbcTag } from '@/components/ui/TbcTag'
import { EASE_OUT } from '@/lib/motion'
import { track } from '@/lib/analytics'
import type { MegaMenuKey } from './navigation'

interface MegaMenuProps {
  menu: MegaMenuKey
  id: string
  onNavigate: () => void
}

const itemMotion = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } },
}

export const MegaMenu = forwardRef<HTMLDivElement, MegaMenuProps>(({ menu, id, onNavigate }, ref) => {
  const reduce = useReducedMotion()
  const go = (label: string) => {
    track('nav_click', { nav_location: `mega_${menu}`, nav_label: label })
    onNavigate()
  }

  return (
    <motion.div
      ref={ref}
      id={id}
      role="region"
      aria-label={menu === 'products' ? 'Products menu' : 'Manufacturers menu'}
      initial={{ opacity: 0, y: reduce ? 0 : -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduce ? 0 : -6, transition: { duration: 0.15 } }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className="on-dark absolute inset-x-0 top-full border-t border-paper/10 bg-ink-800 text-paper shadow-[0_24px_48px_-12px_rgb(0_0_0/0.45)]"
    >
      <motion.div
        className="container-site grid gap-10 py-10 lg:grid-cols-12"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: reduce ? 0 : 0.03 } } }}
      >
        {menu === 'products' ? (
          <>
            <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:col-span-8">
              {categories.map((c) => (
                <motion.li key={c.slug} variants={itemMotion}>
                  <Link
                    to={`/products/${c.slug}`}
                    onClick={() => go(c.name)}
                    className="group flex gap-4 border-b border-paper/10 py-4 transition-colors hover:border-signal/60"
                  >
                    <span className="eyebrow tabular pt-1 text-steel-400 transition-colors group-hover:text-signal">
                      {c.sheet}
                    </span>
                    <span className="flex-1">
                      <span className="flex items-center gap-2 font-display text-lg font-semibold">
                        {c.name}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </span>
                      <span className="mt-1 block text-sm leading-snug text-paper/60">{c.summary}</span>
                    </span>
                  </Link>
                </motion.li>
              ))}
              <motion.li variants={itemMotion} className="flex items-end py-4">
                <Link
                  to="/products"
                  onClick={() => go('All products')}
                  className="eyebrow inline-flex items-center gap-2 text-signal hover:underline underline-offset-4"
                >
                  All products <ArrowUpRight aria-hidden className="size-3.5" />
                </Link>
              </motion.li>
            </ul>
            <motion.div variants={itemMotion} className="lg:col-span-4">
              <div className="seam-texture flex h-full flex-col justify-between gap-8 border border-paper/10 bg-ink p-7">
                <MessageSquareText aria-hidden className="size-6 text-signal" strokeWidth={1.5} />
                <div>
                  <p className="font-display text-h3 text-paper">Not sure which system you need?</p>
                  <p className="mt-3 text-sm text-paper/65">
                    Send us the drawings or describe the job. We will recommend options and price them.
                  </p>
                  <Link
                    to="/contact"
                    onClick={() => go('Not sure what you need')}
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-signal underline-offset-[6px] hover:underline"
                  >
                    Ask our team <ArrowUpRight aria-hidden className="size-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        ) : (
          <>
            <ul className="grid gap-px bg-paper/10 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
              {manufacturers.map((m) => (
                <motion.li key={m.slug} variants={itemMotion} className="bg-ink-800">
                  <div className="flex h-full flex-col p-5">
                    <Link
                      to={`/manufacturers/${m.slug}`}
                      onClick={() => go(m.name)}
                      className="group flex items-start justify-between gap-2"
                    >
                      <span className="font-display text-xl font-bold tracking-tight group-hover:text-signal">
                        {m.name}
                      </span>
                      <ArrowUpRight aria-hidden className="mt-1 size-4 shrink-0 text-paper/60 group-hover:text-signal" />
                    </Link>
                    {m.tbc && <TbcTag q={m.tbc} tone="dark" label="Name TBC" className="mt-2 self-start" />}
                    <p className="mt-3 text-sm leading-snug text-paper/60">{m.knownFor}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5 pt-2">
                      {m.categories.map((slug) => {
                        const c = categoryBySlug(slug)
                        return c ? (
                          <li key={slug}>
                            <Link
                              to={`/products/${slug}`}
                              onClick={() => go(c.name)}
                              className="inline-block border border-paper/15 px-2 py-1 text-xs text-paper/75 hover:border-signal hover:text-signal"
                            >
                              {c.shortName}
                            </Link>
                          </li>
                        ) : null
                      })}
                    </ul>
                  </div>
                </motion.li>
              ))}
            </ul>
            <motion.div variants={itemMotion} className="flex flex-col justify-between gap-6 lg:col-span-3">
              <p className="text-sm text-paper/65">
                Systems we can source for your project. Manufacturer relationships and product lines are being
                confirmed.
              </p>
              <TbcTag q="Q8" tone="dark" label="Relationships TBC" className="self-start" />
              <Link
                to="/manufacturers"
                onClick={() => go('All manufacturers')}
                className="eyebrow inline-flex items-center gap-2 text-signal hover:underline underline-offset-4"
              >
                All manufacturers <ArrowUpRight aria-hidden className="size-3.5" />
              </Link>
            </motion.div>
          </>
        )}
      </motion.div>
    </motion.div>
  )
})
MegaMenu.displayName = 'MegaMenu'
