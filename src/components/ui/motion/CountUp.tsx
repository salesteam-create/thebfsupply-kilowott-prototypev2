import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

interface Props {
  to: number
  suffix?: string
  duration?: number
  className?: string
}

/** Counts up once when scrolled into view. Shows the final value with reduced motion. */
export const CountUp = ({ to, suffix = '', duration = 1.6, className }: Props) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, to, duration])

  return (
    <span ref={ref} className={className}>
      <span aria-hidden>
        {value.toLocaleString('en-US')}
        {suffix}
      </span>
      <span className="sr-only">
        {to.toLocaleString('en-US')}
        {suffix}
      </span>
    </span>
  )
}
