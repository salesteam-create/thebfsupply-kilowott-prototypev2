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
          layout="stacked"
          id="process-title"
          index="A5"
          eyebrow="Project support"
          title="From drawings to delivery."
          intro="Procurement support built around how commercial jobs are bid and built."
          aside={<TbcTag q="Q13" label="Services TBC" className="self-start sm:self-end" />}
        />

        <ol className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative pt-8"
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: EASE_OUT }}
            >
              {/* Rule draws in left to right, step by step */}
              <motion.span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left bg-ink"
                initial={{ scaleX: reduce ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.15, ease: EASE_OUT }}
              />
              <span
                aria-hidden
                className="block font-display text-[4.5rem] leading-[0.85] font-extrabold tracking-[-0.04em] text-brass-700 tabular lg:text-[5.5rem]"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-8 text-h3 font-bold">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-3 max-w-[32ch] text-steel">{s.body}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-20 flex flex-col items-start gap-4 border-t border-ink/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-semibold">Ready for step one?</p>
          <Button arrow onClick={() => quote({ location: 'process_section' })}>
            Send your drawings
          </Button>
        </div>
      </div>
    </section>
  )
}
