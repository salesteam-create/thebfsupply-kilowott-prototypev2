import { Link, useLocation } from 'react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import { categories } from '@/content/categories'
import { manufacturers } from '@/content/manufacturers'
import { site } from '@/content/site'
import { TbcTag } from '@/components/ui/TbcTag'
import { track } from '@/lib/analytics'
import { Logo } from './Logo'

const company = [
  { label: 'About', to: '/about' },
  { label: 'Who We Serve', to: '/who-we-serve' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
  { label: 'Request a Quote', to: '/request-a-quote' },
]

const sheetName = (pathname: string) =>
  pathname === '/'
    ? 'Home'
    : pathname
        .split('/')
        .filter(Boolean)
        .pop()!
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())

const FooterLinks = ({ title, links }: { title: string; links: { label: string; to: string }[] }) => (
  <div>
    <h2 className="eyebrow text-paper/60">{title}</h2>
    <ul className="mt-5 space-y-1">
      {links.map((l) => (
        <li key={l.to}>
          <Link
            to={l.to}
            onClick={() => track('nav_click', { nav_location: 'footer', nav_label: l.label })}
            className="inline-flex min-h-9 items-center text-paper/80 transition-colors hover:text-signal"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
)

/** Footer laid out like a construction drawing title block. */
export const Footer = () => {
  const { pathname } = useLocation()
  const year = new Date().getFullYear()

  return (
    <footer className="on-dark border-t border-paper/10 bg-ink text-paper">
      <div className="container-site pt-20 pb-10 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-6 max-w-[34ch] text-paper/65">
              Distributor of commercial metal wall panels, insulated metal panels, metal roofing and snow retention
              systems.
            </p>
            <ul className="mt-8 space-y-2 text-paper/80">
              <li>
                <a
                  href={site.contact.phoneHref}
                  onClick={() => track('phone_click', { link_location: 'footer' })}
                  className="inline-flex min-h-9 items-center gap-3 hover:text-signal"
                >
                  <Phone aria-hidden className="size-4 text-signal" />
                  <span className="tabular">{site.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  onClick={() => track('email_click', { link_location: 'footer' })}
                  className="inline-flex min-h-9 items-center gap-3 hover:text-signal"
                >
                  <Mail aria-hidden className="size-4 text-signal" />
                  {site.contact.email}
                </a>
              </li>
              <li className="flex gap-3 pt-1">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-signal" />
                <address className="not-italic">
                  {site.address.line1}
                  <br />
                  {site.address.city}, {site.address.region} {site.address.postal}
                </address>
              </li>
            </ul>
            <TbcTag q={site.contact.tbc} tone="dark" label="Contact details TBC" className="mt-5" />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
            <FooterLinks title="Products" links={categories.map((c) => ({ label: c.name, to: `/products/${c.slug}` }))} />
            <FooterLinks
              title="Manufacturers"
              links={manufacturers.map((m) => ({ label: m.name, to: `/manufacturers/${m.slug}` }))}
            />
            <FooterLinks title="Company" links={company} />
          </div>
        </div>

        {/* Title block */}
        <div className="mt-20 grid grid-cols-2 border border-paper/15 text-sm sm:grid-cols-4 lg:grid-cols-6">
          {[
            { k: 'Project', v: site.name },
            { k: 'Sheet', v: sheetName(pathname) },
            { k: 'Service area', v: site.serviceArea.text, q: site.serviceArea.tbc },
            { k: 'Revision', v: 'Prototype v0.3' },
            { k: 'Issued', v: 'December 2026' },
            { k: 'Copyright', v: `© ${year} ${site.name}` },
          ].map((cell) => (
            <div key={cell.k} className="-mt-px -ml-px border-t border-l border-paper/15 p-4">
              <p className="eyebrow text-[0.625rem] text-paper/60">{cell.k}</p>
              <p className="mt-1.5 text-paper/85">{cell.v}</p>
              {cell.q && <TbcTag q={cell.q} tone="dark" label="TBC" className="mt-2" />}
            </div>
          ))}
        </div>

        {/* Oversized wordmark */}
        <svg aria-hidden viewBox="0 0 1000 118" className="mt-16 block w-full select-none" preserveAspectRatio="xMidYMid meet">
          <text
            x="0"
            y="104"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="rgb(236 236 233 / 0.08)"
            style={{ fontFamily: 'var(--font-display)', fontStretch: '72%', fontWeight: 750, fontSize: 132, textTransform: 'uppercase' }}
          >
            BLACKFOREST SUPPLY
          </text>
        </svg>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-paper/60 sm:flex-row">
          <p>Manufacturer names are trademarks of their respective owners.</p>
          <Link to="/privacy" className="inline-flex min-h-11 items-center hover:text-paper">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
