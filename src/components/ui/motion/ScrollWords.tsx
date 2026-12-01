import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { cn } from '@/lib/cn'

interface Segment {
  text: string
  /** Highlight colour class once lit, e.g. "text-signal-700" */
  accent?: string
}

interface Props {
  segments: Segment[]
  as?: 'h2' | 'p'
  id?: string
  className?: string
  /** Colour of unlit words */
  dimClass?: string
  children?: ReactNode
}

const Word = ({
  word,
  progress,
  range,
  accent,
  dimClass,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
  accent?: string
  dimClass: string
}) => {
  const opacity = useTransform(progress, range, [0, 1])
  return (
    <span className="relative inline-block">
      <span aria-hidden className={dimClass}>
        {word}
      </span>
      <motion.span aria-hidden style={{ opacity }} className={cn('absolute inset-0', accent)}>
        {word}
      </motion.span>
    </span>
  )
}

/**
 * Words light up one by one as the block scrolls through the viewport
 * (scroll-linked, not time-based). Screen readers get the full sentence.
 * Reduced motion: shown fully lit.
 */
export const ScrollWords = ({ segments, as = 'h2', id, className, dimClass = 'text-ink/15' }: Props) => {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = segments.flatMap((s) => s.text.split(' ').filter(Boolean).map((w) => ({ w, accent: s.accent })))
  const fullText = segments.map((s) => s.text).join(' ')
  const Tag = as

  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{fullText}</span>
      {words.map(({ w, accent }, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return (
          <span key={`${w}-${i}`}>
            {reduce ? (
              <span aria-hidden className={accent}>
                {w}
              </span>
            ) : (
              <Word word={w} progress={scrollYProgress} range={[start, end]} accent={accent} dimClass={dimClass} />
            )}{' '}
          </span>
        )
      })}
    </Tag>
  )
}
