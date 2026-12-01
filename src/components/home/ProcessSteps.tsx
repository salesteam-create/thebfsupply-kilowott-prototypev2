import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { processSteps } from '@/content/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { TbcTag } from '@/components/ui/TbcTag'
import { useQuoteCta } from '@/lib/useQuoteCta'
import { cn } from '@/lib/cn'

/**
 * Vertical timeline. The orange line fills with scroll position and each step
 * lights up as the line reaches it. Reduced motion: shown complete.
 */
export const ProcessSteps = () => {
  const reduce = useReducedMotion()
  const quote = useQuoteCta()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.7', 'end 0.6'] })
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const [reached, setReached] = useState(reduce ? processSteps.length : 0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!reduce) setReached(Math.min(processSteps.length, Math.floor(v * processSteps.length + 0.35)))
  })

  return (
    <section aria-labelledby="process-title" className="bg-paper py-24 lg:py-40">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              layout="column"
              id="process-title"
              index="A5"
              eyebrow="Project support"
              title={
                <>
                  From drawings
                  <br />
                  <span className="text-mute">to delivery.</span>
                </>
              }
              intro="Procurement support built around how commercial jobs are bid and built."
              aside={<TbcTag q="Q13" label="Services TBC" className="self-start" />}
            />
            <Button arrow className="mt-10" onClick={() => quote({ location: 'process_section' })}>
              Send your drawings
            </Button>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-6 lg:col-start-7">
          {/* Track and scroll-linked fill */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[1.0625rem] w-px bg-ink/15" />
          <motion.span
            aria-hidden
            className="absolute top-2 bottom-2 left-[1.0625rem] w-[3px] -translate-x-px origin-top bg-signal"
            style={{ scaleY: reduce ? 1 : fill }}
          />
          {processSteps.map((s, i) => {
            const lit = i < reached
            return (
              <li key={s.title} className="relative grid grid-cols-[2.25rem_1fr] gap-6 pb-14 last:pb-0 sm:gap-8">
                <span
                  className={cn(
                    'relative z-10 flex size-[2.125rem] items-center justify-center border font-mono text-xs transition-colors duration-300',
                    lit ? 'border-signal bg-signal text-ink' : 'border-ink/30 bg-paper text-steel',
                  )}
                >
                  0{i + 1}
                </span>
                <div>
                  <h3 className="display text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-[0.92]">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-steel">{s.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
