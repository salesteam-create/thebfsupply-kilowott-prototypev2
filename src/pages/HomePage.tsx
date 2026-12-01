import { Seo } from '@/components/ui/Seo'
import { Hero } from '@/components/home/Hero'
import { DistributorIntro } from '@/components/home/DistributorIntro'
import { StatsBand } from '@/components/home/StatsBand'
import { ProductIndex } from '@/components/home/ProductIndex'
import { ManufacturerSection } from '@/components/home/ManufacturerSection'
import { WhyBlackforest } from '@/components/home/WhyBlackforest'
import { ProcessSteps } from '@/components/home/ProcessSteps'
import { AudienceSection } from '@/components/home/AudienceSection'
import { ResourcesSection } from '@/components/home/ResourcesSection'
import { QuoteSection } from '@/components/home/QuoteSection'

/** Organization schema. Address, phone and service area are added once confirmed (Q6, Q7). */
const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Blackforest Supply',
  url: 'https://www.thebfsupply.com/',
  logo: 'https://www.thebfsupply.com/brand/logo-horizontal-ink.png',
  description:
    'Distributor of commercial metal wall panels, insulated metal panels, metal roofing and snow retention systems.',
}

export const HomePage = () => (
  <>
    <Seo
      title="Blackforest Supply | Commercial Metal Wall, Roof and Snow Retention Systems"
      description="Distributor of commercial metal wall panels, insulated metal panels, metal roofing and snow retention systems. Send your drawings for a project quote."
      path="/"
      jsonLd={organizationLd}
    />
    <Hero />
    <DistributorIntro />
    <StatsBand />
    <ProductIndex />
    <ManufacturerSection />
    <WhyBlackforest />
    <ProcessSteps />
    <AudienceSection />
    <ResourcesSection />
    <QuoteSection />
  </>
)
