import { createBrowserRouter } from 'react-router'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { HomePage } from '@/pages/HomePage'
import { PlannedPage } from '@/pages/PlannedPage'
import { RequestQuotePage } from '@/pages/RequestQuotePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

/** Routes follow SITEMAP.md. Inner pages use PlannedPage until Phase 4. */
export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'products',
        element: (
          <PlannedPage
            kind="static"
            title="Commercial exterior building systems"
            description="Metal wall panels, insulated metal panels, metal roofing, snow retention and metal building supplies for commercial projects."
          />
        ),
      },
      { path: 'products/:slug', element: <PlannedPage kind="category" /> },
      {
        path: 'manufacturers',
        element: (
          <PlannedPage
            kind="static"
            title="Manufacturers we supply"
            description="Exterior systems from ATAS International, Central States, CENTRIA and S-5!, sourced for your project."
          />
        ),
      },
      { path: 'manufacturers/:slug', element: <PlannedPage kind="manufacturer" /> },
      {
        path: 'who-we-serve',
        element: (
          <PlannedPage
            kind="static"
            title="Who we serve"
            description="General contractors, metal building contractors, architects and specifiers sourcing commercial exterior systems."
          />
        ),
      },
      { path: 'who-we-serve/:slug', element: <PlannedPage kind="audience" /> },
      {
        path: 'resources',
        element: (
          <PlannedPage
            kind="static"
            title="Technical resources"
            description="Guides, checklists and spec sheets for choosing and pricing commercial exterior systems."
          />
        ),
      },
      {
        path: 'about',
        element: (
          <PlannedPage
            kind="static"
            title="About Blackforest Supply"
            description="A distributor of commercial exterior building systems. Company details to be confirmed."
          />
        ),
      },
      {
        path: 'contact',
        element: (
          <PlannedPage
            kind="static"
            title="Contact us"
            description="Not sure which system you need? Tell us about the project and we will recommend options."
          />
        ),
      },
      {
        path: 'privacy',
        element: (
          <PlannedPage
            kind="static"
            title="Privacy policy"
            description="Privacy policy to be supplied by the client before launch."
          />
        ),
      },
      { path: 'request-a-quote', element: <RequestQuotePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], {
  // Deploy subpath on GitHub Pages; '/' locally
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
})
