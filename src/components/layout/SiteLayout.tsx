import { Outlet, ScrollRestoration } from 'react-router'
import { Header } from './Header'
import { Footer } from './Footer'
import { StickyQuoteBar } from './StickyQuoteBar'
import { AnalyticsDebugPanel } from './AnalyticsDebugPanel'

export const SiteLayout = () => (
  <>
    <a
      href="#main"
      className="sr-only z-[100] bg-signal px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to main content
    </a>
    <Header />
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <Outlet />
    </main>
    <Footer />
    <StickyQuoteBar />
    <AnalyticsDebugPanel />
    <ScrollRestoration />
  </>
)
