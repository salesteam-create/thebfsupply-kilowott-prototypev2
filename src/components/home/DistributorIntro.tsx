import { motion, useReducedMotion } from 'framer-motion'
import { Factory, HardHat, Warehouse } from 'lucide-react'
import { ScrollWords } from '@/components/ui/motion/ScrollWords'
import { Reveal } from '@/components/ui/Reveal'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/cn'

const chain = [
  { icon: Factory, label: 'Manufacturer', note: 'Makes the system. Sells through distributors.' },
  { icon: Warehouse, label: 'Blackforest Supply', note: 'Advises, prices, orders and coordinates.', highlight: true },
  { icon: HardHat, label: 'Your project', note: 'The right system, on site when the crew is ready.' },
]

/**
 * The core reason the business exists, as a scroll-lit statement, followed by
 * the supply chain diagram.
 */
export const DistributorIntro = () => {
  const reduce = useReducedMotion()
  return (
    <section aria-labelledby="intro-title" className="relative bg-paper py-24 lg:py-40">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 border-t border-ink/15 pt-4">
            <span aria-hidden className="size-2 bg-signal" />
            <span>/ A1</span>
            <span className="text-steel">How it works</span>
            <span aria-hidden className="mono ml-auto text-sm text-ink/30">
              +
            </span>
          </p>
        </Reveal>

        <ScrollWords
          id="intro-title"
          className="mt-10 max-w-[18ch] text-[clamp(2.5rem,1rem+5.2vw,6.25rem)] leading-[0.9] lg:mt-14"
          dimClass="text-mute"
          segments={[
            { text: 'The manufacturers in your spec sell through distributors.' },
            { text: 'We’re the distributor', accent: 'text-signal-700' },
            { text: 'that gets their systems to your job.' },
          ]}
        />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <p className="text-lead text-steel">
              Manufacturers like ATAS, Central States and S-5! supply contractors through distributors. We help you
              choose the system, price it for your project and get it delivered.
            </p>
          </Reveal>
        </div>

        {/* Supply chain */}
        <ol className="relative mt-16 grid gap-4 md:grid-cols-3 lg:mt-24" aria-label="How materials reach your project">
          <motion.span
            aria-hidden
            className="absolute top-1/2 right-[8%] left-[8%] hidden h-px origin-left bg-ink/30 md:block"
            initial={{ scaleX: reduce ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: EASE_OUT }}
          />
          {chain.map((step, i) => (
            <motion.li
              key={step.label}
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.15, ease: EASE_OUT }}
              className={cn(
                'cut-corner relative flex min-h-64 flex-col justify-between p-7 [--cut:1.5rem] lg:p-9',
                step.highlight ? 'on-dark bg-ink text-paper' : 'border border-ink/15 bg-paper-50',
              )}
            >
              <div className="flex items-start justify-between">
                <span className={cn('eyebrow', step.highlight ? 'text-paper/70' : 'text-steel')}>/ 0{i + 1}</span>
                <step.icon
                  aria-hidden
                  className={cn('size-7', step.highlight ? 'text-signal' : 'text-ink')}
                  strokeWidth={1.4}
                />
              </div>
              <div>
                <p className="display text-[2.25rem] leading-none">{step.label}</p>
                <p className={cn('mt-3', step.highlight ? 'text-paper/70' : 'text-steel')}>{step.note}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
