import { ButtonLink } from "@/components/site/ButtonLink"
import { WorkCard } from "@/components/site/cards"
import { Section } from "@/components/site/Section"
import { SectionHeader } from "@/components/site/SectionHeader"
import { workSection } from "@/content/home"
import { works } from "@/content/works"

export function WorkSection() {
  return (
    <Section id="work">
      <div className="flex w-full max-w-[1120px] flex-col items-start gap-6 tablet:flex-row tablet:items-end">
        <SectionHeader tag={workSection.tag} title={workSection.title} align="start" className="flex-1" />
        <ButtonLink href={workSection.cta.href}>{workSection.cta.label}</ButtonLink>
      </div>

      <div className="grid w-full max-w-[1120px] grid-cols-1 gap-1.5 rounded-[10px] bg-ui-2 p-1.5 desktop:grid-cols-2">
        {works.slice(0, workSection.count).map((work, i, list) => (
          <WorkCard
            key={work.slug}
            work={work}
            // Nombre impair : la dernière carte prend toute la largeur
            className={list.length % 2 === 1 && i === list.length - 1 ? "desktop:col-span-2" : undefined}
          />
        ))}
      </div>
    </Section>
  )
}
