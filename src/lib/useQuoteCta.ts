import { useCallback } from 'react'
import { useNavigate } from 'react-router'
import type { CategorySlug, ManufacturerSlug } from '@/content/types'
import { useQuotePrefill } from '@/store/quote.store'
import { track } from './analytics'

export const QUOTE_ANCHOR_ID = 'quote'

interface QuoteCtaOptions {
  /** Where the CTA sits, for analytics: header, hero, sticky, inline, menu, footer */
  location: string
  category?: CategorySlug
  manufacturer?: ManufacturerSlug
}

/**
 * Every "Request a quote" action goes through here. If the current page has a
 * quote form, prefill it and scroll to it. Otherwise go to /request-a-quote with
 * the context in the query string.
 */
export const useQuoteCta = () => {
  const navigate = useNavigate()
  const prefill = useQuotePrefill((s) => s.prefill)

  return useCallback(
    ({ location, category, manufacturer }: QuoteCtaOptions) => {
      track('cta_click', { cta: 'request_quote', cta_location: location, product_category: category, manufacturer })
      const target = document.getElementById(QUOTE_ANCHOR_ID)
      if (target) {
        if (category || manufacturer) prefill({ category, manufacturer })
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        window.setTimeout(() => target.focus({ preventScroll: true }), reduce ? 0 : 600)
        return
      }
      const params = new URLSearchParams()
      if (category) params.set('category', category)
      if (manufacturer) params.set('manufacturer', manufacturer)
      const qs = params.toString()
      navigate(`/request-a-quote${qs ? `?${qs}` : ''}`)
    },
    [navigate, prefill],
  )
}
