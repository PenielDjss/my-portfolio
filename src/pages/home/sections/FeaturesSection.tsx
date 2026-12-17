import { FeatureCard, Ticker } from "@/components/site/cards"
import { Section } from "@/components/site/Section"
import { SectionHeader } from "@/components/site/SectionHeader"
import { features } from "@/content/home"

export function FeaturesSection() {
  const { highlight } = features
  const HighlightIcon = highlight.icon

  return (
    <Section id="features">
      <SectionHeader
        tag={features.tag}
        title={features.title}
        description={features.description}
        className="max-w-[1120px]"
      />

      <div className="flex w-full max-w-[1120px] flex-col gap-1.5 rounded-[10px] bg-ui-2 p-1.5">
        <div className="flex flex-col gap-1.5 tablet:flex-row tablet:gap-2.5">
          <div className="h-[480px] overflow-hidden rounded-[4px] tablet:h-[520px] tablet:w-1/2 desktop:h-[580px]">
            <video
              src={highlight.video.src}
              poster={highlight.video.poster}
              aria-label={highlight.video.label}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between gap-6 overflow-hidden rounded-[4px] bg-ui-1 tablet:flex-1">
            <div className="flex flex-col gap-2.5 p-6">
              <HighlightIcon size={36} weight="fill" />
              <h3 className="text-h4">{highlight.title}</h3>
              <p className="text-body-l-secondary">{highlight.description}</p>
            </div>
            <div className="flex flex-col gap-3 py-6">
              {highlight.tickerRows.map((items, i) => (
                <Ticker key={i} items={items} direction={i % 2 === 0 ? "left" : "right"} />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-1.5 tablet:grid-cols-2 desktop:grid-cols-3">
          {features.cards.map((card) => (
            <FeatureCard key={card.title} {...card} className="rounded-[4px]" />
          ))}
        </div>
      </div>
    </Section>
  )
}
