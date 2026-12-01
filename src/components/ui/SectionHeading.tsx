import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal } from './Reveal'

interface Props {
  /** Sheet-style index, e.g. "A1" */
  index?: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'dark'
  id?: string
  className?: string
  /** Extra element on the right (e.g. a link) */
  aside?: ReactNode
}

/**
 * Section header in the drawing-set style: a sheet index and label on a hairline
 * rule, then a large title.
 */
export const SectionHeading = ({ index, eyebrow, title, intro, tone = 'light', id, className, aside }: Props) => {
  const dark = tone === 'dark'
  return (
    <Reveal as="header" className={cn('grid gap-8 lg:grid-cols-12 lg:gap-12', className)}>
      <div
        className={cn(
          'flex items-center gap-4 border-t pt-4 lg:col-span-12',
          dark ? 'border-paper/15 text-brass' : 'border-ink/15 text-brass-700',
        )}
      >
        {index && <span className="eyebrow tabular">{index}</span>}
        <span className={cn('eyebrow', dark ? 'text-paper/70' : 'text-steel')}>{eyebrow}</span>
      </div>
      <h2 id={id} className={cn('text-h2 lg:col-span-7', dark ? 'text-paper' : 'text-ink')}>
        {title}
      </h2>
      {(intro || aside) && (
        <div className="flex flex-col justify-end gap-6 lg:col-span-5">
          {intro && <p className={cn('text-lead max-w-[46ch]', dark ? 'text-paper/75' : 'text-steel')}>{intro}</p>}
          {aside}
        </div>
      )}
    </Reveal>
  )
}
