interface SeoProps {
  title: string
  description: string
  path: string
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
}

const ORIGIN = 'https://www.thebfsupply.com'

/**
 * Per-route head tags using React 19's built-in metadata hoisting.
 * Production must prerender these into static HTML (see PROJECT_STRATEGY.md section 4).
 */
export const Seo = ({ title, description, path, jsonLd }: SeoProps) => (
  <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={`${ORIGIN}${path}`} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={`${ORIGIN}${path}`} />
    <meta property="og:type" content="website" />
    {jsonLd && (
      <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
    )}
  </>
)
