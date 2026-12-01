import { create } from 'zustand'
import type { CategorySlug, ManufacturerSlug } from '@/content/types'

/**
 * Lets any CTA on a page prefill the on-page quote form (category or
 * manufacturer) before scrolling to it. Form field state itself lives in
 * the QuoteForm component.
 */
interface QuotePrefillState {
  category: CategorySlug | ''
  manufacturer: ManufacturerSlug | ''
  /** Incremented on every prefill so the form can react even to the same value */
  version: number
  prefill: (values: { category?: CategorySlug | ''; manufacturer?: ManufacturerSlug | '' }) => void
}

export const useQuotePrefill = create<QuotePrefillState>()((set) => ({
  category: '',
  manufacturer: '',
  version: 0,
  prefill: (values) =>
    set((s) => ({
      category: values.category ?? s.category,
      manufacturer: values.manufacturer ?? s.manufacturer,
      version: s.version + 1,
    })),
}))
