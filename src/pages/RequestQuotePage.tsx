import { useSearchParams } from 'react-router'
import { Seo } from '@/components/ui/Seo'
import { QuoteSection } from '@/components/home/QuoteSection'
import { isCategorySlug } from '@/content/categories'
import { isManufacturerSlug } from '@/content/manufacturers'

/** Standalone quote page. Accepts ?category= and ?manufacturer= from CTAs. */
export const RequestQuotePage = () => {
  const [params] = useSearchParams()
  const c = params.get('category') ?? ''
  const m = params.get('manufacturer') ?? ''
  const category = isCategorySlug(c) ? c : undefined
  const manufacturer = isManufacturerSlug(m) ? m : undefined

  return (
    <>
      <Seo
        title="Request a Quote | Blackforest Supply"
        description="Request pricing for commercial metal wall panels, insulated metal panels, metal roofing, snow retention and metal building supplies."
        path="/request-a-quote"
      />
      <div className="bg-ink pt-16 lg:pt-[4.5rem]" />
      <QuoteSection
        formType={manufacturer && !category ? 'manufacturer_quote' : category ? 'category_quote' : 'general_quote'}
        lockedCategory={category}
        defaultManufacturer={manufacturer}
        draftKey={`request-${category ?? 'general'}-${manufacturer ?? ''}`}
      />
    </>
  )
}
