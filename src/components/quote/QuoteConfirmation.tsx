import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { CheckCircle2, FlaskConical, RotateCcw } from 'lucide-react'
import { site } from '@/content/site'
import { TbcTag } from '@/components/ui/TbcTag'
import { Button } from '@/components/ui/Button'

interface Props {
  firstName: string
  categoryName: string
  categorySlug?: string
  payload: Record<string, unknown>
  onReset: () => void
}

export const QuoteConfirmation = ({ firstName, categoryName, categorySlug, payload, onReset }: Props) => {
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => headingRef.current?.focus(), [])

  return (
    <div className="flex flex-col gap-7">
      <div className="flex items-start gap-4">
        <CheckCircle2 aria-hidden className="mt-1 size-7 shrink-0 text-success" strokeWidth={1.75} />
        <div>
          <h3 ref={headingRef} tabIndex={-1} className="text-h3 focus:outline-none">
            Thanks{firstName ? `, ${firstName}` : ''}. Your request is ready.
          </h3>
          <p className="mt-2 text-steel">
            {categoryName} quote request. {site.responseTime.text}{' '}
            <TbcTag q={site.responseTime.tbc} label="TBC" />
          </p>
        </div>
      </div>

      <div role="note" className="flex gap-3 border border-dashed border-signal-700/50 bg-paper-200 p-4 text-sm text-ink">
        <FlaskConical aria-hidden className="mt-0.5 size-4 shrink-0 text-signal-700" />
        <p>
          <strong>Prototype:</strong> this enquiry has not been sent or stored. Below is the data the live site would
          send to the sales team and CRM, including the lead source.
        </p>
      </div>

      <details className="group border border-ink/10 bg-paper/60">
        <summary className="flex min-h-11 cursor-pointer items-center px-4 text-sm font-semibold marker:text-signal-700">
          View submission payload
        </summary>
        <pre className="max-h-80 overflow-auto border-t border-ink/10 px-4 py-3 font-mono text-[0.6875rem] leading-relaxed text-ink">
          {JSON.stringify(payload, null, 2)}
        </pre>
      </details>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {categorySlug ? (
          <Link
            to={`/products/${categorySlug}`}
            className="font-semibold text-signal-700 underline-offset-[6px] hover:underline"
          >
            Back to {categoryName}
          </Link>
        ) : (
          <Link to="/products" className="font-semibold text-signal-700 underline-offset-[6px] hover:underline">
            Browse products
          </Link>
        )}
        <Button variant="secondary" onClick={onReset} icon={<RotateCcw aria-hidden className="size-4" />}>
          Start another request
        </Button>
      </div>
    </div>
  )
}
