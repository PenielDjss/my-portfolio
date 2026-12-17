import { FaqItem } from "@/components/site/cards"
import { Section } from "@/components/site/Section"
import { SectionHeader } from "@/components/site/SectionHeader"
import { faqs } from "@/content/home"
import type { AccentTitle } from "@/content/types"
import { cn } from "@/lib/utils"

type FaqSectionProps = {
  id?: string
  title?: AccentTitle
  description?: string
}

/** FAQ en deux colonnes séparées par un trait pointillé (réutilisée sur la page Contact). */
export function FaqSection({ id, title = faqs.title, description = faqs.description }: FaqSectionProps) {
  return (
    <Section id={id} inset={false}>
      <SectionHeader tag={faqs.tag} title={title} description={description} className="px-5 tablet:px-10" />

      <div className="flex w-full flex-col tablet:flex-row tablet:items-start">
        <div className="flex flex-1 flex-col">
          {faqs.left.map((faq, i) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              className={cn("px-11 py-6 tablet:pr-6 tablet:pl-16", i === 0 && "border-t-2")}
            />
          ))}
        </div>
        <div aria-hidden className="w-0.5 self-stretch border-r-2 border-dashed-ui max-tablet:hidden" />
        <div className="flex flex-1 flex-col">
          {faqs.right.map((faq, i) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              className={cn("px-11 py-6 tablet:pr-16 tablet:pl-6", i === 0 && "tablet:border-t-2")}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
