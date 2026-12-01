import { useEffect, useState } from 'react'
import { Activity, ChevronDown, X } from 'lucide-react'
import { subscribeToEvents, type LoggedEvent } from '@/lib/analytics'
import { getAttribution } from '@/lib/attribution'
import { cn } from '@/lib/cn'

const KEY = 'bfs_debug'

const isEnabled = () => {
  try {
    const param = new URLSearchParams(window.location.search).get('debug')
    if (param === '1') sessionStorage.setItem(KEY, '1')
    if (param === '0') sessionStorage.removeItem(KEY)
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/**
 * Review aid. Add ?debug=1 to any URL to see dataLayer events and captured
 * attribution as they happen. ?debug=0 turns it off.
 */
export const AnalyticsDebugPanel = () => {
  const [enabled, setEnabled] = useState(false)
  const [open, setOpen] = useState(true)
  const [events, setEvents] = useState<LoggedEvent[]>([])

  useEffect(() => setEnabled(isEnabled()), [])
  useEffect(() => (enabled ? subscribeToEvents(setEvents) : undefined), [enabled])

  if (!enabled) return null
  const attribution = getAttribution().last_touch

  return (
    <aside
      aria-label="Analytics debug panel"
      className="fixed bottom-20 left-3 z-[70] w-[min(22rem,calc(100vw-1.5rem))] border border-ink/20 bg-white text-xs text-ink shadow-xl lg:bottom-4"
    >
      <div className="flex items-center justify-between border-b border-ink/10 bg-ink px-3 py-2 text-paper">
        <span className="flex items-center gap-2 font-semibold">
          <Activity aria-hidden className="size-3.5 text-signal" /> dataLayer ({events.length})
        </span>
        <span className="flex gap-1">
          <button type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Collapse' : 'Expand'} className="p-1">
            <ChevronDown aria-hidden className={cn('size-4 transition-transform', !open && 'rotate-180')} />
          </button>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem(KEY)
              setEnabled(false)
            }}
            aria-label="Close debug panel"
            className="p-1"
          >
            <X aria-hidden className="size-4" />
          </button>
        </span>
      </div>
      {open && (
        <div className="max-h-72 overflow-y-auto">
          <div className="border-b border-ink/10 px-3 py-2 text-steel">
            <span className="font-semibold text-ink">Source:</span> {attribution.traffic_source} /{' '}
            {attribution.traffic_medium}
            {attribution.utm_campaign && ` · ${attribution.utm_campaign}`}
          </div>
          <ol className="divide-y divide-ink/5">
            {[...events].reverse().map((e, i) => (
              <li key={`${e.at}-${i}`} className="px-3 py-2">
                <p className={cn('font-mono font-semibold', e.event.startsWith('quote_request') && 'text-success')}>
                  {e.event}
                </p>
                <p className="mt-0.5 break-all font-mono text-[0.6875rem] text-steel">
                  {Object.entries(e.params)
                    .filter(([, v]) => v !== undefined && v !== '')
                    .map(([k, v]) => `${k}=${String(v)}`)
                    .join('  ')}
                </p>
              </li>
            ))}
            {events.length === 0 && <li className="px-3 py-3 text-steel">No events yet. Click a CTA or use the form.</li>}
          </ol>
        </div>
      )}
    </aside>
  )
}
