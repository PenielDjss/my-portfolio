import { MagnifyingGlassPlusIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

type ZoomableImageProps = React.ComponentProps<"img"> & {
  alt: string
  onZoom: () => void
  /** Classes du bouton qui entoure l'image (taille, coins arrondis…). */
  wrapperClassName?: string
}

/** Image cliquable qui ouvre la visionneuse (voir `useImageLightbox`). */
export function ZoomableImage({ onZoom, wrapperClassName, alt, ...image }: ZoomableImageProps) {
  return (
    <button
      type="button"
      onClick={onZoom}
      aria-label={`Agrandir l’image : ${alt}`}
      className={cn(
        "group/zoom relative block cursor-zoom-in outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        wrapperClassName,
      )}
    >
      <img alt={alt} {...image} />
      {/* Indice visuel : toujours visible sur mobile, au survol sur ordinateur */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-text-primary/70 text-ui-1 transition-opacity tablet:opacity-0 tablet:group-hover/zoom:opacity-100 tablet:group-focus-visible/zoom:opacity-100"
      >
        <MagnifyingGlassPlusIcon size={18} weight="bold" />
      </span>
    </button>
  )
}
