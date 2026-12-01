import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'
import { stepLabels } from './schema'

/** Step indicator: named steps with a progress rule beneath. */
export const QuoteProgress = ({ step }: { step: number }) => {
  const total = stepLabels.length
  return (
    <div>
      <p className="sr-only" aria-live="polite">
        Step {step + 1} of {total}: {stepLabels[step]}
      </p>
      <ol aria-hidden className="grid grid-cols-3 gap-2">
        {stepLabels.map((label, i) => {
          const done = i < step
          const current = i === step
          return (
            <li key={label} className="flex flex-col gap-2.5">
              <div className="relative h-[3px] overflow-hidden bg-ink/10">
                <div
                  className={cn(
                    'absolute inset-y-0 left-0 bg-brass transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                    done || current ? 'w-full' : 'w-0',
                    current && 'bg-ink',
                  )}
                />
              </div>
              <span
                className={cn(
                  'flex items-center gap-1.5 text-xs font-semibold tracking-wide',
                  current ? 'text-ink' : done ? 'text-brass-700' : 'text-steel/70',
                )}
              >
                {done ? (
                  <Check className="size-3.5" strokeWidth={2.5} />
                ) : (
                  <span className="tabular">{String(i + 1).padStart(2, '0')}</span>
                )}
                {label}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
