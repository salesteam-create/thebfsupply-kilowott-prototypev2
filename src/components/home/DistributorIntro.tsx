import { motion, useReducedMotion } from 'framer-motion'
import { Factory, HardHat, Warehouse } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { EASE_OUT } from '@/lib/motion'

const chain = [
  { icon: Factory, label: 'Manufacturer', note: 'Makes the system. Sells through distributors.' },
  { icon: Warehouse, label: 'Blackforest Supply', note: 'Advises, prices, orders and coordinates.', highlight: true },
  { icon: HardHat, label: 'Your project', note: 'The right system, on site when the crew is ready.' },
]

/**
 * Explains the distribution model. This is the core reason the business exists
 * and the reason a contractor needs it.
 */
export const DistributorIntro = () => {
  const reduce = useReducedMotion()
  return (
    <section aria-labelledby="intro-title" className="relative bg-paper py-24 lg:py-36">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <p className="eyebrow flex items-center gap-4 text-brass-700">
            <span className="tabular">A1</span>
            <span className="text-steel">How it works</span>
          </p>
          <h2 id="intro-title" className="mt-8 font-display text-[clamp(2rem,1.35rem+2.5vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.028em]">
            The manufacturers in your spec sell through distributors.{' '}
            <span className="text-brass-700">We’re the distributor that gets their systems to your job.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-end lg:col-span-4">
          <p className="text-lead text-steel">
            Manufacturers like ATAS, Central States and S-5! supply contractors through distributors. We help you
            choose the system, price it for your project and get it delivered.
          </p>
        </Reveal>
      </div>

      {/* Supply chain diagram */}
      <div className="container-site mt-16 lg:mt-24">
        <ol className="relative grid gap-px border border-ink/10 bg-ink/10 md:grid-cols-3" aria-label="How materials reach your project">
          {chain.map((step, i) => (
            <motion.li
              key={step.label}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: EASE_OUT }}
              className={step.highlight ? 'on-dark bg-ink p-7 text-paper lg:p-10' : 'bg-paper p-7 lg:p-10'}
            >
              <div className="flex items-center justify-between">
                <step.icon
                  aria-hidden
                  className={step.highlight ? 'size-7 text-brass' : 'size-7 text-brass-700'}
                  strokeWidth={1.4}
                />
                <span className={step.highlight ? 'eyebrow tabular text-paper/60' : 'eyebrow tabular text-steel'}>
                  0{i + 1}
                </span>
              </div>
              <p className="mt-10 font-display text-h3 font-bold">{step.label}</p>
              <p className={step.highlight ? 'mt-2 text-paper/70' : 'mt-2 text-steel'}>{step.note}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
