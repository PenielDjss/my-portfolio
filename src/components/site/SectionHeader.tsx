import { cn } from "@/lib/utils"

import { AccentHeading } from "@/components/site/AccentHeading"
import { Tag } from "@/components/site/Tag"
import type { AccentTitle } from "@/content/types"

type SectionHeaderProps = {
  tag?: string
  title: AccentTitle
  description?: string
  as?: "h1" | "h2"
  align?: "center" | "start"
  className?: string
}

/** En-tête de section : étiquette, grand titre (max 520 px) et texte secondaire (max 360 px). */
export function SectionHeader({ tag, title, description, as = "h2", align = "center", className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {tag && <Tag>{tag}</Tag>}
      <AccentHeading title={title} as={as} className="max-w-[520px]" />
      {description && <p className="text-body-l-secondary max-w-[360px]">{description}</p>}
    </div>
  )
}
