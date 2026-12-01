import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface Props {
  children: ReactNode
  className?: string
  /** Seconds per loop */
  speed?: number
  label: string
}

/**
 * Continuous horizontal ticker. CSS-only, pauses on hover, and stops with
 * reduced motion. Content is duplicated for a seamless loop; the copy is
 * hidden from assistive tech.
 */
export const Marquee = ({ children, className, speed = 40, label }: Props) => (
  <div role="region" aria-label={label} className={cn('group relative flex overflow-hidden', className)}>
    <style>{`@keyframes bfs-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    <div
      className="flex w-max shrink-0 group-hover:[animation-play-state:paused] motion-reduce:!animate-none"
      style={{ animation: `bfs-marquee ${speed}s linear infinite` }}
    >
      <div className="flex shrink-0 items-center">{children}</div>
      <div aria-hidden inert className="flex shrink-0 items-center">
        {children}
      </div>
    </div>
  </div>
)
