import { Link } from 'react-router'
import { categories } from '@/content/categories'
import { Seo } from '@/components/ui/Seo'
import { ButtonLink } from '@/components/ui/Button'

export const NotFoundPage = () => (
  <>
    <Seo title="Page not found | Blackforest Supply" description="This page could not be found." path="/404" />
    <section className="seam-texture-light bg-paper pt-36 pb-24 lg:pt-48 lg:pb-36">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow tabular text-signal-700">Sheet 404</p>
          <h1 className="mt-4 text-h1">This sheet is missing from the set.</h1>
          <p className="mt-6 max-w-[44ch] text-lead text-steel">
            The page you were looking for has moved or does not exist. Try a product category, or ask us directly.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/" arrow>
              Back to home
            </ButtonLink>
            <ButtonLink to="/request-a-quote" variant="secondary">
              Request a quote
            </ButtonLink>
          </div>
        </div>
        <ul className="border-t border-ink/15 lg:col-span-5">
          {categories.map((c) => (
            <li key={c.slug} className="border-b border-ink/15">
              <Link to={`/products/${c.slug}`} className="flex min-h-14 items-center gap-4 hover:text-signal-700">
                <span className="eyebrow tabular text-steel">{c.sheet}</span>
                <span className="font-display text-lg font-semibold">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
)
