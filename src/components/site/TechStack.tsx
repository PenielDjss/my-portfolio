import { SquaresFourIcon } from "@phosphor-icons/react"

import type { Tech } from "@/content/types"

/** Grille des technologies d'un projet : logo officiel, nom et usage dans le projet. */
export function TechStack({ title, items }: { title: string; items: Tech[] }) {
  return (
    <div className="flex w-full max-w-[1120px] flex-col gap-6">
      <h3 className="mx-auto w-full max-w-[800px]">{title}</h3>
      <ul className="grid grid-cols-1 gap-1.5 rounded-[10px] bg-ui-2 p-1.5 tablet:grid-cols-2 desktop:grid-cols-3">
        {items.map((tech) => (
          <li key={tech.name} className="flex items-start gap-4 rounded-[4px] bg-ui-1 p-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-[10px] border-2 border-dashed-ui">
              {tech.icon ? (
                <svg role="img" viewBox="0 0 24 24" aria-hidden className="size-6" fill={`#${tech.icon.hex}`}>
                  <path d={tech.icon.path} />
                </svg>
              ) : (
                <SquaresFourIcon size={24} weight="fill" />
              )}
            </span>
            <span className="flex flex-col gap-1.5">
              <span className="text-h4">{tech.name}</span>
              <span className="text-body-m text-text-secondary">{tech.usage}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
