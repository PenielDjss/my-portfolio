import type { RichBlock } from "@/content/types"
import { cn } from "@/lib/utils"

/** Affiche le texte riche du CMS Framer (titres h3 et paragraphes). */
export function RichText({ blocks, className }: { blocks: RichBlock[]; className?: string }) {
  return (
    <div className={cn("flex w-full flex-col gap-4", className)}>
      {blocks.map((block, i) => {
        const children = block.children.map((part, j) =>
          part.href ? (
            <a
              key={j}
              href={part.href}
              target="_blank"
              rel="noreferrer"
              className="text-text-primary underline underline-offset-4 hover:opacity-70"
            >
              {part.text}
            </a>
          ) : part.bold ? (
            <strong key={j} className="font-semibold text-text-primary">
              {part.text}
            </strong>
          ) : (
            part.text
          ),
        )
        return block.tag === "h3" ? (
          <h3 key={i} className={cn(i > 0 && "mt-6")}>
            {children}
          </h3>
        ) : (
          <p key={i} className="text-body-l-secondary leading-[1.5em] whitespace-pre-line">
            {children}
          </p>
        )
      })}
    </div>
  )
}
