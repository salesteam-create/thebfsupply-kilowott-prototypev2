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
  /**
   * split: title left, intro right (default)
   * stacked: large title across the width, intro beneath
   * column: everything in one narrow column, for use beside other content
   */
  layout?: 'split' | 'stacked' | 'column'
}

/**
 * Section header in the drawing-set style: a sheet index and label on a hairline
 * rule, then the title. The layout varies by section so the page rhythm does not
 * repeat.
 */
export const SectionHeading = ({
  index,
  eyebrow,
  title,
  intro,
  tone = 'light',
  id,
  className,
  aside,
  layout = 'split',
}: Props) => {
  const dark = tone === 'dark'
  const label = (
    <div
      className={cn(
        'flex items-center gap-3 border-t pt-4',
        layout !== 'column' && 'lg:col-span-12',
        dark ? 'border-paper/15' : 'border-ink/15',
      )}
    >
      <span aria-hidden className="size-2 shrink-0 bg-signal" />
      {index && (
        <span className={cn('eyebrow tabular', dark ? 'text-paper' : 'text-ink')}>/ {index}</span>
      )}
      <span className={cn('eyebrow', dark ? 'text-paper/70' : 'text-steel')}>{eyebrow}</span>
      <span aria-hidden className={cn('mono ml-auto text-sm leading-none', dark ? 'text-paper/40' : 'text-ink/30')}>
        +
      </span>
    </div>
  )
  const introEl = intro && (
    <p className={cn('text-lead max-w-[46ch]', dark ? 'text-paper/75' : 'text-steel')}>{intro}</p>
  )
  const titleColour = dark ? 'text-paper' : 'text-ink'

  if (layout === 'column') {
    return (
      <Reveal as="header" className={cn('flex flex-col gap-8', className)}>
        {label}
        <h2 id={id} className={cn('text-h2', titleColour)}>
          {title}
        </h2>
        {introEl}
        {aside}
      </Reveal>
    )
  }

  if (layout === 'stacked') {
    return (
      <Reveal as="header" className={cn('grid gap-8 lg:grid-cols-12 lg:gap-x-12', className)}>
        {label}
        <h2 id={id} className={cn('text-h1 lg:col-span-10', titleColour)}>
          {title}
        </h2>
        {(intro || aside) && (
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:col-span-12">
            {introEl}
            {aside}
          </div>
        )}
      </Reveal>
    )
  }

  return (
    <Reveal as="header" className={cn('grid gap-8 lg:grid-cols-12 lg:gap-12', className)}>
      {label}
      <h2 id={id} className={cn('text-h2 lg:col-span-7', titleColour)}>
        {title}
      </h2>
      {(intro || aside) && (
        <div className="flex flex-col justify-end gap-6 lg:col-span-5">
          {introEl}
          {aside}
        </div>
      )}
    </Reveal>
  )
}
