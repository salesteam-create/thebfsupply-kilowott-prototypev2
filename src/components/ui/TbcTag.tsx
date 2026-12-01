import type { QuestionRef } from '@/content/types'
import { cn } from '@/lib/cn'

interface TbcTagProps {
  q: QuestionRef
  tone?: 'light' | 'dark'
  className?: string
  label?: string
}

/**
 * Marks content that is not yet confirmed by the client. The question number
 * points to OPEN_QUESTIONS.md. Remove once answered.
 */
export const TbcTag = ({ q, tone = 'light', className, label = 'To confirm' }: TbcTagProps) => (
  <span
    className={cn(
      'inline-flex shrink-0 items-center gap-1.5 border border-dashed px-1.5 py-px align-middle font-sans text-[0.625rem] font-semibold uppercase leading-4 tracking-[0.12em] whitespace-nowrap',
      tone === 'dark' ? 'border-brass/60 text-brass' : 'border-brass-700/50 text-brass-700',
      className,
    )}
    title={`${label}: see ${q} in OPEN_QUESTIONS.md`}
  >
    <span aria-hidden className="size-1 rounded-full bg-current" />
    {label} · {q}
  </span>
)
