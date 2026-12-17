import type { Icon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"

type TagProps = {
  children: React.ReactNode
  /** primary : fond gris clair ; secondary : fond noir (bandeaux défilants). */
  variant?: "primary" | "secondary"
  icon?: Icon
  className?: string
}

/** Étiquette « Tag L » de Framer. */
export function Tag({ children, variant = "primary", icon: IconComponent, className }: TagProps) {
  return (
    <span
      className={cn(
        "text-body-m-bold inline-flex shrink-0 items-center gap-2 rounded-[4px] px-3 py-1.5 whitespace-nowrap",
        variant === "primary" ? "bg-ui-2 text-text-primary" : "bg-text-primary text-ui-1",
        className,
      )}
    >
      {IconComponent && <IconComponent size={16} className="text-ui-1" />}
      {children}
    </span>
  )
}

type SmallTagProps = {
  children: React.ReactNode
  className?: string
}

/** Petite étiquette « Tag S » des cartes d'articles (couleurs passées en classes). */
export function SmallTag({ children, className }: SmallTagProps) {
  return <span className={cn("text-body-s rounded-[4px] p-1.5", className)}>{children}</span>
}
