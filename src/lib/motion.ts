import type { Transition, Variants } from 'framer-motion'

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1]

export const durations = { fast: 0.15, base: 0.3, medium: 0.45, slow: 0.75, hero: 1.2 } as const

export const revealTransition: Transition = { duration: durations.slow, ease: EASE_OUT }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
}

/** Reduced-motion variant: opacity only. */
export const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: durations.base } },
}

export const stagger = (gap = 0.07, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
})
