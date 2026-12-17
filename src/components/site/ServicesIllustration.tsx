import type { Icon } from "@phosphor-icons/react"
import { FileTextIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

type ServicesIllustrationProps = {
  title: string
  steps: string[]
  services: { label: string; icon: Icon }[]
  className?: string
}

/**
 * Illustration codée de la section Tarifs : les services proposés gravitent autour
 * d'une carte « Votre projet » qui rappelle les étapes, de l'appel découverte à la livraison.
 */
export function ServicesIllustration({ title, steps, services, className }: ServicesIllustrationProps) {
  const half = Math.ceil(services.length / 2)
  const rows = [services.slice(0, half), services.slice(half)]

  const chips = (items: typeof services, offset: number) => (
    <div className="flex flex-wrap justify-center gap-2">
      {items.map((service, i) => {
        const ServiceIcon = service.icon
        return (
          <span
            key={service.label}
            className="text-body-m-bold inline-flex animate-[float_6s_ease-in-out_infinite] items-center gap-2 rounded-[10px] border-2 border-dashed-ui bg-ui-1 px-3 py-2 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.06)]"
            style={{ animationDelay: `${(i + offset) * -0.75}s` }}
          >
            <ServiceIcon size={16} weight="fill" />
            {service.label}
          </span>
        )
      })}
    </div>
  )

  return (
    <div
      aria-hidden
      className={cn(
        "relative flex min-h-[360px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[4px] bg-ui-1 p-6",
        // Trame de points discrète, comme une feuille de travail
        "bg-[radial-gradient(var(--color-ui-2)_1.5px,transparent_1.5px)] [background-size:18px_18px]",
        className,
      )}
    >
      {chips(rows[0], 0)}

      {/* Carte centrale : le projet du client et le parcours jusqu'au devis */}
      <div className="flex w-full max-w-[280px] flex-col gap-4 rounded-[10px] bg-text-primary p-5 text-ui-1 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-[8px] bg-ui-1 text-text-primary">
            <FileTextIcon size={20} weight="fill" />
          </span>
          <span className="text-h4">{title}</span>
        </div>
        <ol className="flex flex-col gap-2.5">
          {steps.map((step, i) => (
            <li key={step} className="text-body-m flex items-center gap-2.5">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-ui-1/40 text-[11px] font-semibold">
                {i + 1}
              </span>
              <span className={i === 0 ? "text-ui-1" : "text-ui-1/70"}>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {chips(rows[1], half)}
    </div>
  )
}
