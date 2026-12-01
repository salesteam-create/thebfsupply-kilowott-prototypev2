import { motion, useReducedMotion } from 'framer-motion'
import { processSteps } from '@/content/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { TbcTag } from '@/components/ui/TbcTag'
import { EASE_OUT } from '@/lib/motion'
import { useQuoteCta } from '@/lib/useQuoteCta'

/** Project support and procurement, explained as a four-step process. */
export const ProcessSteps = () => {
  const reduce = useReducedMotion()
  const quote = useQuoteCta()
  return (
    <section aria-labelledby="process-title" className="bg-paper py-24 lg:py-36">
      <div className="container-site">
        <SectionHeading
          id="process-title"
          index="A5"
          eyebrow="Project support"
          title="From drawings to delivery."
          intro="Procurement support built around how commercial jobs are bid and built."
          aside={<TbcTag q="Q13" label="Services TBC" className="self-start" />}
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-8">
          {/* Connecting rule (desktop) */}
          <motion.span
            aria-hidden
            className="absolute top-[1.0625rem] right-0 left-0 hidden h-px origin-left bg-ink/20 lg:block"
            initial={{ scaleX: reduce ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: EASE_OUT }}
          />
          {processSteps.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative"
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: EASE_OUT }}
            >
              <span className="relative z-10 inline-flex size-[2.125rem] items-center justify-center border border-ink bg-paper font-display text-sm font-bold tabular">
                {i + 1}
              </span>
              <h3 className="mt-6 text-h3 font-bold">{s.title}</h3>
              <p className="mt-3 max-w-[32ch] text-steel">{s.body}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col items-start gap-4 border-t border-ink/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-semibold">Ready for step one?</p>
          <Button arrow onClick={() => quote({ location: 'process_section' })}>
            Send your drawings
          </Button>
        </div>
      </div>
    </section>
  )
}
