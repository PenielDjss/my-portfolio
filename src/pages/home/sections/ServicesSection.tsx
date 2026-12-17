import { FeatureCard } from "@/components/site/cards"
import { Section } from "@/components/site/Section"
import { SectionHeader } from "@/components/site/SectionHeader"
import { services } from "@/content/home"
import { cn } from "@/lib/utils"

/**
 * Grille bord à bord séparée par des pointillés. En desktop, les colonnes
 * extérieures ont 64 px de marge côté bord, comme dans Framer.
 */
export function ServicesSection() {
  return (
    <Section inset={false}>
      <SectionHeader
        tag={services.tag}
        title={services.title}
        description={services.description}
        className="px-5 tablet:px-10"
      />

      <div className="grid w-full grid-cols-1 border-y-2 border-dashed-ui tablet:grid-cols-2 desktop:grid-cols-3">
        {services.cards.map((card, i) => (
          <FeatureCard
            key={card.title}
            {...card}
            className={cn(
              "border-dashed-ui max-tablet:px-11",
              i > 0 && "max-tablet:border-t-2",
              // tablette : 2 colonnes
              i % 2 === 0 ? "tablet:max-desktop:border-r-2 tablet:max-desktop:pl-16" : "tablet:max-desktop:pr-16",
              i >= 2 && "tablet:max-desktop:border-t-2",
              // desktop : 3 colonnes
              i % 3 === 0 && "desktop:border-r-2 desktop:pl-16",
              i % 3 === 2 && "desktop:border-l-2 desktop:pr-16",
              i >= 3 && "desktop:border-t-2",
            )}
          />
        ))}
      </div>
    </Section>
  )
}
