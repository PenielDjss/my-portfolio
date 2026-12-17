import { Section } from "@/components/site/Section"
import { Tag } from "@/components/site/Tag"
import { about } from "@/content/home"

export function AboutSection() {
  return (
    <Section>
      <div className="flex w-full max-w-[1120px] flex-col items-center gap-10.5 tablet:flex-row tablet:items-start tablet:justify-between">
        <Tag>{about.tag}</Tag>
        <p className="text-h2 tablet:w-3/5">
          {about.quote}
          <span className="text-text-secondary">{about.quoteMuted}</span>
        </p>
      </div>
    </Section>
  )
}
