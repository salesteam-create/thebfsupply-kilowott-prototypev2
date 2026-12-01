import { CountUp } from '@/components/ui/motion/CountUp'
import { RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { TbcTag } from '@/components/ui/TbcTag'
import { categories } from '@/content/categories'
import { manufacturers } from '@/content/manufacturers'
import type { QuestionRef } from '@/content/types'

interface Stat {
  value?: number
  suffix?: string
  /** Shown instead of a number until the client supplies the figure */
  placeholder?: string
  label: string
  tbc?: QuestionRef
}

/**
 * Big-number band. Only the first two figures are real (they come from the
 * content model). The others are labelled placeholders: no figures are invented.
 */
const stats: Stat[] = [
  { value: categories.length, label: 'System categories' },
  { value: manufacturers.length, label: 'Manufacturers', tbc: 'Q8' },
  { placeholder: 'XX', suffix: '+', label: 'Years supplying contractors', tbc: 'Q12' },
  { placeholder: 'XXX', suffix: '+', label: 'Projects supplied', tbc: 'Q12' },
]

export const StatsBand = () => (
  <section aria-label="Blackforest Supply in numbers" className="on-dark relative bg-ink text-paper">
    <div aria-hidden className="grid-lines-dark absolute inset-0" />
    <div className="container-site relative">
      <RevealGroup as="ul" className="grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <RevealItem
            as="li"
            key={s.label}
            className={[
              'flex flex-col justify-between gap-6 border-paper/15 py-10 lg:py-14',
              i % 2 === 1 ? 'border-l pl-5 sm:pl-8' : 'pr-5 sm:pr-8',
              i > 1 ? 'border-t lg:border-t-0' : '',
              i === 2 ? 'lg:border-l lg:pl-8' : '',
              i > 0 ? 'lg:pl-8' : '',
            ].join(' ')}
          >
            <span className="eyebrow text-paper/60">/ 0{i + 1}</span>
            <div>
              <p className="display text-[clamp(3.5rem,2rem+4vw,6.5rem)] leading-[0.85]">
                {s.value !== undefined ? (
                  <CountUp to={s.value} suffix={s.suffix} />
                ) : (
                  <span className="text-paper/60">
                    {s.placeholder}
                    {s.suffix}
                  </span>
                )}
              </p>
              <p className="mt-3 text-sm text-paper/75">{s.label}</p>
              {s.tbc && <TbcTag q={s.tbc} tone="dark" label={s.value === undefined ? 'Figure TBC' : 'TBC'} className="mt-3" />}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  </section>
)
