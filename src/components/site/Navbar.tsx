import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { StackIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"

import { ButtonLink } from "@/components/site/ButtonLink"
import { navigation } from "@/content/site"

/** Logo : carré noir avec l'icône Phosphor « Stack ». */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to={navigation.logoHref}
      aria-label="Accueil"
      className={cn(
        "inline-flex rounded-[10px] bg-text-primary p-2.5 text-ui-1 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]",
        className,
      )}
    >
      <StackIcon className="size-6 desktop:size-7" />
    </Link>
  )
}

const linkClasses = "text-body-l opacity-60 transition-opacity hover:opacity-100 aria-[current=page]:opacity-100"

/** Barre de navigation fixe (composant Framer « Navigation Bar »). */
export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b-2 border-dashed-ui bg-ui-1 px-5 py-5 tablet:px-10">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-13">
        <div className="flex items-center justify-between max-tablet:w-full tablet:w-50">
          <Logo />
          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative rounded-[10px] bg-text-primary p-3 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] tablet:hidden"
          >
            <span className="relative block size-6">
              <span
                className={cn(
                  "absolute left-1 h-0.5 w-4 bg-ui-1 transition-transform duration-300",
                  open ? "top-[11px] rotate-45" : "top-2",
                )}
              />
              <span
                className={cn(
                  "absolute left-1 h-0.5 w-4 bg-ui-1 transition-transform duration-300",
                  open ? "top-[11px] -rotate-45" : "top-3.5",
                )}
              />
            </span>
          </button>
        </div>

        <nav className="flex items-center gap-6 max-tablet:hidden">
          {navigation.links.map((link) => (
            <NavLink key={link.href} to={link.href} className={linkClasses}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex w-50 justify-end max-tablet:hidden">
          <ButtonLink href={navigation.cta.href}>{navigation.cta.label}</ButtonLink>
        </div>
      </div>

      {/* Menu mobile déroulant */}
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.44,0,0.56,1)] tablet:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          {/* Un clic sur un lien referme le menu */}
          <nav onClick={() => setOpen(false)} className="flex flex-col items-center gap-10.5 pt-13 pb-2">
            {navigation.links.map((link) => (
              <NavLink key={link.href} to={link.href} className={linkClasses}>
                {link.label}
              </NavLink>
            ))}
            <ButtonLink href={navigation.cta.href}>{navigation.cta.label}</ButtonLink>
          </nav>
        </div>
      </div>
    </header>
  )
}
