import { reasons } from '@/content/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ResponsiveImg } from '@/components/ui/ResponsiveImg'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal'
import { TbcTag } from '@/components/ui/TbcTag'
import { Button } from '@/components/ui/Button'
import { useQuoteCta } from '@/lib/useQuoteCta'

export const WhyBlackforest = () => {
  const quote = useQuoteCta()
  return (
    <section aria-labelledby="why-title" className="on-dark seam-texture relative bg-ink py-24 text-paper lg:py-36">
      <div className="container-site">
        <SectionHeading
          id="why-title"
          tone="dark"
          index="A4"
          eyebrow="Why buy through us"
          title={
            <>
              A specialist, <span className="text-brass">not a catalog.</span>
            </>
          }
          intro="Exterior systems are specified, not picked off a shelf. You need a supplier who reads the drawings."
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-[4/5]">
              <ResponsiveImg
                image={{
                  base: '/images/seam-wall-dark',
                  alt: 'Dark standing seam metal cladding rising against a blue sky',
                  ratio: 1600 / 1067,
                }}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-[40%_50%]"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-6">
            <RevealGroup as="ol" className="border-t border-paper/15">
              {reasons.map((r, i) => (
                <RevealItem as="li" key={r.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-paper/15 py-8">
                  <span className="eyebrow tabular pt-1.5 text-brass">0{i + 1}</span>
                  <div>
                    <h3 className="text-h3 font-semibold">{r.title}</h3>
                    <p className="mt-2 max-w-[52ch] text-paper/70">{r.body}</p>
                    {r.tbc && <TbcTag q={r.tbc} tone="dark" className="mt-3" />}
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
            <Reveal className="mt-10">
              <Button tone="dark" arrow onClick={() => quote({ location: 'why_section' })}>
                Talk to us about your project
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
