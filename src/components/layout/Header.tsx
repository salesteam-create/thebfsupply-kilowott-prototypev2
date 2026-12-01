import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, Phone } from 'lucide-react'
import { cn } from '@/lib/cn'
import { track } from '@/lib/analytics'
import { useQuoteCta } from '@/lib/useQuoteCta'
import { site } from '@/content/site'
import { Button } from '@/components/ui/Button'
import { Logo } from './Logo'
import { MegaMenu } from './MegaMenu'
import { MobileMenu } from './MobileMenu'
import { primaryNav, type MegaMenuKey } from './navigation'

const HOVER_OPEN_DELAY = 80
const HOVER_CLOSE_DELAY = 180

export const Header = () => {
  const { pathname } = useLocation()
  const quote = useQuoteCta()
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<MegaMenuKey | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const triggerRefs = useRef<Partial<Record<MegaMenuKey, HTMLButtonElement | null>>>({})
  const hoverTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [pathname])

  const closeMega = useCallback((returnFocus = false) => {
    setOpenMenu((current) => {
      if (returnFocus && current) triggerRefs.current[current]?.focus()
      return null
    })
  }, [])

  // Escape and outside click close the mega-menu
  useEffect(() => {
    if (!openMenu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMega(true)
    }
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) closeMega()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [openMenu, closeMega])

  const openWithTracking = (key: MegaMenuKey) => {
    setOpenMenu((current) => {
      if (current !== key) track('mega_menu_open', { menu: key })
      return key
    })
  }

  const scheduleOpen = (key: MegaMenuKey) => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => openWithTracking(key), HOVER_OPEN_DELAY)
  }
  const scheduleClose = () => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setOpenMenu(null), HOVER_CLOSE_DELAY)
  }
  const cancelClose = () => window.clearTimeout(hoverTimer.current)

  const onTriggerKeyDown = (key: MegaMenuKey) => (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      openWithTracking(key)
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLAnchorElement>(`#mega-${key} a`)?.focus()
      })
    }
  }

  // Transparent over the light home hero until scrolled; dark only while a mega-menu is open
  const overlay = pathname === '/' && !scrolled && !openMenu
  const dark = openMenu !== null

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        onMouseEnter={cancelClose}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300',
          overlay && 'bg-transparent text-ink',
          !overlay && openMenu && 'bg-ink-800 text-paper',
          !overlay && !openMenu && 'bg-paper/90 text-ink shadow-[0_1px_0_0_rgb(20_20_18/0.1)] backdrop-blur-md',
          dark && 'on-dark',
        )}
      >
        <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
          <Logo tone={dark ? 'dark' : 'light'} />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {primaryNav.map((item) =>
                item.mega ? (
                  <li key={item.label} onMouseEnter={() => scheduleOpen(item.mega!)}>
                    <button
                      ref={(el) => {
                        triggerRefs.current[item.mega!] = el
                      }}
                      type="button"
                      aria-expanded={openMenu === item.mega}
                      aria-controls={`mega-${item.mega}`}
                      onClick={() => (openMenu === item.mega ? setOpenMenu(null) : openWithTracking(item.mega!))}
                      onKeyDown={onTriggerKeyDown(item.mega)}
                      className={cn(
                        'eyebrow flex h-10 items-center gap-1 px-3 text-[0.75rem] whitespace-nowrap transition-colors',
                        dark ? 'hover:text-signal' : 'hover:text-signal-700',
                        (openMenu === item.mega || pathname.startsWith(item.to)) && (dark ? 'text-signal' : 'text-signal-700'),
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden
                        className={cn('size-4 transition-transform duration-200', openMenu === item.mega && 'rotate-180')}
                      />
                    </button>
                  </li>
                ) : (
                  <li key={item.label} onMouseEnter={() => scheduleClose()}>
                    <NavLink
                      to={item.to}
                      onClick={() => track('nav_click', { nav_location: 'header', nav_label: item.label })}
                      className={({ isActive }) =>
                        cn(
                          'eyebrow flex h-10 items-center px-3 text-[0.75rem] whitespace-nowrap transition-colors',
                          dark ? 'hover:text-signal' : 'hover:text-signal-700',
                          isActive && (dark ? 'text-signal' : 'text-signal-700'),
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={site.contact.phoneHref}
              onClick={() => track('phone_click', { link_location: 'header' })}
              className={cn(
                'hidden min-h-11 items-center gap-2 text-sm font-medium 2xl:flex',
                dark ? 'text-paper/80 hover:text-paper' : 'text-steel hover:text-ink',
              )}
            >
              <Phone aria-hidden className="size-4" strokeWidth={1.75} />
              <span className="tabular">{site.contact.phoneDisplay}</span>
            </a>
            <Button
              tone={dark ? 'dark' : 'light'}
              onClick={() => quote({ location: 'header' })}
              className="hidden h-11 px-4 text-sm sm:inline-flex"
              arrow
            >
              Request a quote
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="-mr-2 flex size-11 items-center justify-center xl:hidden"
            >
              <Menu aria-hidden className="size-6" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {openMenu && (
            <MegaMenu key={openMenu} menu={openMenu} id={`mega-${openMenu}`} onNavigate={() => setOpenMenu(null)} />
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>{mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}</AnimatePresence>
    </>
  )
}
