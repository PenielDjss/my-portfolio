import { PricingCard } from "@/components/site/cards"
import { ServicesIllustration } from "@/components/site/ServicesIllustration"
import { Section } from "@/components/site/Section"
import { SectionHeader } from "@/components/site/SectionHeader"
import { pricing } from "@/content/home"

export function PricingSection() {
  return (
    <Section>
      <SectionHeader
        tag={pricing.tag}
        title={pricing.title}
        description={pricing.description}
        className="max-w-[1120px]"
      />

      <div className="flex w-full max-w-[1120px] flex-col gap-1.5 overflow-hidden rounded-[10px] bg-ui-2 p-1.5 tablet:flex-row">
        <ServicesIllustration
          title={pricing.illustration.title}
          steps={pricing.illustration.steps}
          services={pricing.services}
          className="tablet:flex-1"
        />
        <PricingCard plan={pricing.plan} className="tablet:w-1/2" />
      </div>
    </Section>
  )
}
