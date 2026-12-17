import { cn } from "@/lib/utils"

type SectionProps = React.ComponentProps<"section"> & {
  /** false : pas de marges latérales (grilles bord à bord, FAQ). */
  inset?: boolean
}

/**
 * Section de page Framer : trait pointillé en haut, 100 px de marge verticale
 * (40 px sur mobile) et contenu centré avec 52 px d'écart.
 */
export function Section({ inset = true, className, children, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "flex flex-col items-center gap-13 border-t-2 border-dashed-ui py-10 tablet:py-25",
        inset && "px-5 tablet:px-10",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  )
}
