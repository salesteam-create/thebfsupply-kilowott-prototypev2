import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Mail, Phone, X } from 'lucide-react'
import { categories } from '@/content/categories'
import { manufacturers } from '@/content/manufacturers'
import { site } from '@/content/site'
import { Button } from '@/components/ui/Button'
import { TbcTag } from '@/components/ui/TbcTag'
import { EASE_OUT } from '@/lib/motion'
import { track } from '@/lib/analytics'
import { useQuoteCta } from '@/lib/useQuoteCta'
import { cn } from '@/lib/cn'
import { Logo } from './Logo'
import { primaryNav, type MegaMenuKey } from './navigation'

interface Props {
  onClose: () => void
}

/** Full-screen mobile navigation dialog with focus trap and scroll lock. */
export const MobileMenu = ({ onClose }: Props) => {
  const reduce = useReducedMotion()
  const quote = useQuoteCta()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [expanded, setExpanded] = useState<MegaMenuKey | null>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  const nav = (label: string) => {
    track('nav_click', { nav_location: 'mobile_menu', nav_label: label })
    onClose()
  }

  return (
    <motion.div
      ref={dialogRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0, y: reduce ? 0 : -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduce ? 0 : -8, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="on-dark seam-texture fixed inset-0 z-[60] flex flex-col bg-ink text-paper xl:hidden"
    >
      <div className="container-site flex h-16 shrink-0 items-center justify-between">
        <Logo tone="dark" onClick={onClose} />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="-mr-2 flex size-11 items-center justify-center"
        >
          <X aria-hidden className="size-6" strokeWidth={1.75} />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-site flex-1 overflow-y-auto overscroll-contain pb-8">
        <ul className="border-t border-paper/10">
          {primaryNav.map((item) => {
            const key = item.mega
            if (!key) {
              return (
                <li key={item.label} className="border-b border-paper/10">
                  <Link
                    to={item.to}
                    onClick={() => nav(item.label)}
                    className="flex min-h-14 items-center font-display text-2xl font-semibold"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            }
            const isOpen = expanded === key
            const panelId = `mobile-${key}`
            return (
              <li key={item.label} className="border-b border-paper/10">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setExpanded(isOpen ? null : key)}
                  className="flex min-h-14 w-full items-center justify-between font-display text-2xl font-semibold"
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden
                    className={cn('size-5 text-signal transition-transform duration-200', isOpen && 'rotate-180')}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <ul className="pb-4">
                        {(key === 'products' ? categories : manufacturers).map((entry) => {
                          const to = key === 'products' ? `/products/${entry.slug}` : `/manufacturers/${entry.slug}`
                          const tbc = 'tbc' in entry ? entry.tbc : undefined
                          return (
                            <li key={entry.slug}>
                              <Link
                                to={to}
                                onClick={() => nav(entry.name)}
                                className="flex min-h-12 items-center gap-3 text-paper/80"
                              >
                                {'sheet' in entry && (
                                  <span className="eyebrow tabular w-6 text-signal">{entry.sheet}</span>
                                )}
                                {entry.name}
                                {tbc && <TbcTag q={tbc} tone="dark" label="TBC" />}
                              </Link>
                            </li>
                          )
                        })}
                        <li>
                          <Link
                            to={item.to}
                            onClick={() => nav(`All ${item.label}`)}
                            className="eyebrow flex min-h-12 items-center text-signal"
                          >
                            All {item.label.toLowerCase()}
                          </Link>
                        </li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 space-y-3 text-paper/75">
          <a
            href={site.contact.phoneHref}
            onClick={() => track('phone_click', { link_location: 'mobile_menu' })}
            className="flex min-h-11 items-center gap-3"
          >
            <Phone aria-hidden className="size-4 text-signal" /> <span className="tabular">{site.contact.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${site.contact.email}`}
            onClick={() => track('email_click', { link_location: 'mobile_menu' })}
            className="flex min-h-11 items-center gap-3"
          >
            <Mail aria-hidden className="size-4 text-signal" /> {site.contact.email}
          </a>
          <TbcTag q={site.contact.tbc} tone="dark" label="Contact details TBC" />
        </div>
      </nav>

      <div className="container-site shrink-0 border-t border-paper/10 bg-ink py-4">
        <Button
          tone="dark"
          size="lg"
          arrow
          className="w-full"
          onClick={() => {
            onClose()
            window.setTimeout(() => quote({ location: 'mobile_menu' }), 50)
          }}
        >
          Request a quote
        </Button>
      </div>
    </motion.div>
  )
}
