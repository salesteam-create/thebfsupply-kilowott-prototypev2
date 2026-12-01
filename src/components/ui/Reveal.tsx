import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeOnly, fadeUp, revealTransition, stagger } from '@/lib/motion'

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  /** Delay in seconds */
  delay?: number
  as?: 'div' | 'li' | 'section' | 'header'
}

/** Fades content up once when it scrolls into view. Opacity only with reduced motion. */
export const Reveal = ({ children, delay = 0, as = 'div', ...rest }: RevealProps) => {
  const reduce = useReducedMotion()
  const Comp = motion[as] as typeof motion.div
  const variants: Variants = reduce
    ? fadeOnly
    : { hidden: fadeUp.hidden!, visible: { opacity: 1, y: 0, transition: { ...revealTransition, delay } } }
  return (
    <Comp initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={variants} {...rest}>
      {children}
    </Comp>
  )
}

interface RevealGroupProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  gap?: number
  as?: 'div' | 'ul' | 'ol'
}

/** Parent that staggers child <RevealItem>s. */
export const RevealGroup = ({ children, gap = 0.07, as = 'div', ...rest }: RevealGroupProps) => {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger(gap)} {...rest}>
      {children}
    </Comp>
  )
}

export const RevealItem = ({ children, as = 'div', ...rest }: RevealProps) => {
  const reduce = useReducedMotion()
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp variants={reduce ? fadeOnly : fadeUp} {...rest}>
      {children}
    </Comp>
  )
}
