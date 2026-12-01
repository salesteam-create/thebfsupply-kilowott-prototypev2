import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { ResponsiveImage } from '@/content/types'
import { ResponsiveImg } from '@/components/ui/ResponsiveImg'
import { cn } from '@/lib/cn'

interface Props {
  image: ResponsiveImage
  sizes: string
  className?: string
  imgClassName?: string
  /** Direction the mask opens from */
  from?: 'bottom' | 'left'
}

/**
 * Image that is unmasked as it scrolls into view, with a slight inner
 * parallax. Scroll-linked (scrubbed), not a one-off animation.
 * Reduced motion: shown fully, no parallax.
 */
export const ScrollRevealImage = ({ image, sizes, className, imgClassName, from = 'bottom' }: Props) => {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const reveal = useTransform(scrollYProgress, [0, 0.4], [100, 0])
  const clipPath = useTransform(reveal, (v) =>
    from === 'bottom' ? `inset(${v}% 0 0 0)` : `inset(0 ${v}% 0 0)`,
  )
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const scale = useTransform(scrollYProgress, [0, 0.4], [1.18, 1.08])

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { clipPath }}>
        <motion.div className="absolute inset-[-8%_0]" style={reduce ? undefined : { y, scale }}>
          <ResponsiveImg image={image} sizes={sizes} className={imgClassName} />
        </motion.div>
      </motion.div>
    </div>
  )
}
