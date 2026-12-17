import { useState } from "react"
import { Link } from "react-router-dom"
import { InstagramLogoIcon, LinkedinLogoIcon, XLogoIcon } from "@phosphor-icons/react"

import { AccentHeading } from "@/components/site/AccentHeading"
import { ButtonLabel, primaryButtonClasses } from "@/components/site/ButtonLink"
import { footer } from "@/content/site"

const socialIcons = {
  x: XLogoIcon,
  linkedin: LinkedinLogoIcon,
  instagram: InstagramLogoIcon,
}

/** Pied de page (composant Framer « Footer »). */
export function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="flex flex-col items-center gap-21 border-t-2 border-dashed-ui pt-10 tablet:pt-25">
      <div className="flex w-full max-w-[1200px] flex-col gap-10.5 px-5 tablet:flex-row tablet:px-10">
        <div className="flex flex-1 flex-col gap-6">
          <AccentHeading title={footer.title} as="h2" className="max-w-[600px] tracking-normal" />
          <div className="flex flex-col gap-3">
            <p className="text-body-l-secondary max-w-[360px]">{footer.newsletter.description}</p>

            {/* Newsletter : pas encore branchée à un service d'envoi. */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubscribed(true)
              }}
              className="flex w-fit items-center gap-6 rounded-[14px] border-2 border-dashed-ui p-1"
            >
              <label className="sr-only" htmlFor="newsletter-email">
                E-mail
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder={footer.newsletter.placeholder}
                className="w-40 bg-transparent p-3 text-base outline-none placeholder:text-text-secondary"
              />
              <button type="submit" className={primaryButtonClasses + " shadow-none"} disabled={subscribed}>
                <ButtonLabel>{subscribed ? "Merci !" : footer.newsletter.submitLabel}</ButtonLabel>
              </button>
            </form>

            <div className="flex items-center gap-3">
              {footer.socials.map((social) => {
                const Icon = socialIcons[social.icon as keyof typeof socialIcons]
                return (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="group/social overflow-hidden rounded-[17px] border-2 border-dashed-ui p-2"
                  >
                    <Icon size={18} className="transition-transform duration-300 group-hover/social:-rotate-12" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-9 tablet:w-[32%]">
          {footer.columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <p className="text-body-l">{column.title}</p>
              {column.links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-body-l opacity-60 transition-opacity hover:opacity-100"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex w-full flex-col items-center gap-6 border-t-2 border-dashed-ui">
        <div className="w-full max-w-[1200px] px-5 pt-6 tablet:px-10">
          <p className="text-body-l-secondary">{footer.copyright}</p>
        </div>
        <div className="w-full max-w-[1200px] px-5 pb-5 tablet:px-10">
          {/* Texte « auto-fit » de Framer : occupe toute la largeur disponible */}
          <p className="text-center text-[27.5vw] leading-[1.2] font-medium desktop:text-[330px]">{footer.bigName}</p>
        </div>
      </div>
    </footer>
  )
}
