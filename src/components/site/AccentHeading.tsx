import { cn } from "@/lib/utils"

import type { AccentTitle } from "@/content/types"

type AccentHeadingProps = {
  title: AccentTitle
  as?: "h1" | "h2" | "h3"
  className?: string
}

/** Grand titre de section avec le mot d'accent final en Instrument Serif italique. */
export function AccentHeading({ title, as: Tag = "h2", className }: AccentHeadingProps) {
  return (
    <Tag className={cn("text-display text-balance", className)}>
      {title.text} <span className="text-accent-serif tracking-normal">{title.accent}</span>
    </Tag>
  )
}
