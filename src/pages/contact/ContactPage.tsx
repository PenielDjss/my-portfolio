import { Link } from "react-router-dom"
import { EnvelopeSimpleIcon, PhoneCallIcon, QuestionIcon } from "@phosphor-icons/react"

import { AccentHeading } from "@/components/site/AccentHeading"
import { ButtonLabel, primaryButtonClasses } from "@/components/site/ButtonLink"
import { Tag } from "@/components/site/Tag"
import { contactPage } from "@/content/pages"
import { contact } from "@/content/site"
import { FaqSection } from "@/pages/home/sections/FaqSection"
import { usePageMeta } from "@/hooks/usePageMeta"

const cardIcons = { phone: PhoneCallIcon, email: EnvelopeSimpleIcon, faq: QuestionIcon }

const fieldClasses =
  "w-full rounded-[10px] border-2 border-dashed-ui bg-transparent px-4 py-6 text-base leading-[1.2] text-text-primary outline-none placeholder:text-text-secondary focus:border-solid"

/** Page « Contact » : cartes, formulaire et FAQ. */
export default function ContactPage() {
  usePageMeta({
    title: "Contact",
    description:
      "Un projet web ou mobile ? Contactez Péniel Djossou, développeur Full Stack à Cotonou : devis sur mesure après un appel découverte.",
  })
  const { form } = contactPage

  // Pas de serveur d'envoi : on ouvre la messagerie du visiteur avec le message prérempli.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (key: string) => String(data.get(key) ?? "").trim()
    const subject = `${get("request")} — ${get("name")}`
    const body = `${get("message")}\n\n${get("name")}\n${get("email")}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <section className="flex flex-col items-center gap-13 px-5 pt-35 pb-10 tablet:px-10 tablet:pt-50 tablet:pb-25">
        <div className="flex w-full max-w-[1120px] flex-col items-start gap-6 tablet:flex-row tablet:items-end">
          <div className="flex flex-1 flex-col items-start gap-6">
            <Tag>{contactPage.tag}</Tag>
            <AccentHeading as="h1" title={contactPage.title} className="max-w-[520px]" />
          </div>
          <p className="text-body-l-secondary max-w-[360px] tablet:flex-1 tablet:text-right">
            {contactPage.description}
          </p>
        </div>

        <div className="flex w-full max-w-[1120px] flex-col gap-1.5 overflow-hidden rounded-[10px] bg-ui-2 p-1.5 tablet:flex-row">
          <div className="flex flex-col gap-1.5 tablet:flex-1">
            {contactPage.cards.map((card) => {
              const Icon = cardIcons[card.icon as keyof typeof cardIcons]
              const external = /^(mailto|tel):/.test(card.link.href)
              const linkClasses = "text-body-l break-all opacity-60 transition-opacity hover:opacity-100"
              return (
                <div
                  key={card.title}
                  className="flex min-h-[200px] flex-1 flex-col justify-between gap-10.5 rounded-[4px] bg-ui-1 p-6"
                >
                  <Icon size={36} />
                  <div className="flex flex-col gap-3">
                    <h2 className="text-h4">{card.title}</h2>
                    <p className="text-body-m max-w-[260px] text-text-secondary">{card.description}</p>
                    {external ? (
                      <a href={card.link.href} className={linkClasses}>
                        {card.link.label}
                      </a>
                    ) : (
                      <Link to={card.link.href} className={linkClasses}>
                        {card.link.label}
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-[4px] bg-ui-1 p-6 tablet:flex-1">
            <label className="flex flex-col gap-1.5">
              <span className="text-body-s">{form.fields.name.label}</span>
              <input name="name" required placeholder={form.fields.name.placeholder} className={fieldClasses} />
            </label>
            <div className="flex flex-col gap-6 tablet:flex-row tablet:gap-1.5">
              <label className="flex flex-1 flex-col gap-1.5">
                <span className="text-body-s">{form.fields.email.label}</span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder={form.fields.email.placeholder}
                  className={fieldClasses}
                />
              </label>
              <label className="flex flex-1 flex-col gap-1.5">
                <span className="text-body-s">{form.fields.request.label}</span>
                <select name="request" required defaultValue="" className={fieldClasses}>
                  <option value="" disabled>
                    {form.fields.request.placeholder}
                  </option>
                  {form.fields.request.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="text-body-s">{form.fields.message.label}</span>
              <textarea
                name="message"
                required
                placeholder={form.fields.message.placeholder}
                className={fieldClasses + " min-h-[180px] resize-y"}
              />
            </label>
            <button type="submit" className={primaryButtonClasses + " w-full shadow-none"}>
              <ButtonLabel>{form.submitLabel}</ButtonLabel>
            </button>
            <p className="text-body-m -mt-3 text-center text-text-secondary">{form.note}</p>
          </form>
        </div>
      </section>

      <FaqSection id="faqs" description={contactPage.faqDescription} />
    </>
  )
}
