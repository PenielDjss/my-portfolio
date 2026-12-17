import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

type ButtonLinkProps = {
  href: string
  children: string
  className?: string
}

/** Contenu du bouton : au survol, le texte glisse vers le haut et une copie arrive par le bas. */
export function ButtonLabel({ children }: { children: string }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.44,0,0.56,1)] group-hover/btn:-translate-y-[150%]">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 block translate-y-[150%] transition-transform duration-500 ease-[cubic-bezier(0.44,0,0.56,1)] group-hover/btn:translate-y-0"
      >
        {children}
      </span>
    </span>
  )
}

export const primaryButtonClasses =
  "group/btn text-body-l inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-text-primary px-6 py-3 text-ui-1 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] transition-opacity outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60"

/** Bouton principal noir (« Primary Button » de Framer), rendu comme un lien. */
export function ButtonLink({ href, children, className }: ButtonLinkProps) {
  const external = /^(https?:|mailto:|tel:)/.test(href)
  const classes = cn(primaryButtonClasses, className)
  if (external) {
    return (
      <a href={href} className={classes}>
        <ButtonLabel>{children}</ButtonLabel>
      </a>
    )
  }
  return (
    <Link to={href} className={classes}>
      <ButtonLabel>{children}</ButtonLabel>
    </Link>
  )
}
