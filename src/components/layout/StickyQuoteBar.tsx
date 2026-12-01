import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { EASE_OUT } from '@/lib/motion'
import { QUOTE_ANCHOR_ID, useQuoteCta } from '@/lib/useQuoteCta'

/**
 * Mobile and tablet only. Appears once the visitor scrolls past the first
 * screen, and hides while the on-page quote form is visible.
 */
export const StickyQuoteBar = () => {
  const { pathname } = useLocation()
  const quote = useQuoteCta()
  const reduce = useReducedMotion()
  const [pastHero, setPastHero] = useState(false)
  const [formVisible, setFormVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    const target = document.getElementById(QUOTE_ANCHOR_ID)
    if (!target) {
      setFormVisible(false)
      return
    }
    const io = new IntersectionObserver(([entry]) => setFormVisible(Boolean(entry?.isIntersecting)), {
      threshold: 0.05,
    })
    io.observe(target)
    return () => io.disconnect()
  }, [pathname])

  const hidden = pathname === '/request-a-quote'
  const show = pastHero && !formVisible && !hidden

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: reduce ? 0 : '100%', opacity: reduce ? 0 : 1 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: reduce ? 0 : '100%', opacity: reduce ? 0 : 1 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-paper/10 bg-ink/95 pb-[env(safe-area-inset-bottom)] text-paper backdrop-blur-md xl:hidden"
        >
          <div className="container-site flex items-center justify-between gap-4 py-3">
            <p className="text-sm leading-tight text-paper/80">
              <span className="block font-semibold text-paper">Pricing for your project?</span>
              Send drawings or a scope.
            </p>
            <Button tone="dark" arrow className="h-11 shrink-0 px-4 text-sm" onClick={() => quote({ location: 'sticky' })}>
              Get a quote
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
