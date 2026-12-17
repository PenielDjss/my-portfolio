import { useState } from "react"
import { Link } from "react-router-dom"
import type { Icon } from "@phosphor-icons/react"
import { CaretDownIcon, PlusCircleIcon, StarIcon } from "@phosphor-icons/react"

import { ButtonLink } from "@/components/site/ButtonLink"
import { SmallTag, Tag } from "@/components/site/Tag"
import type { BlogPost } from "@/content/blog"
import type { Faq } from "@/content/types"
import type { Work } from "@/content/works"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Statistique (« Stats Card ») : libellé gris puis grand chiffre       */
/* ------------------------------------------------------------------ */
export function StatsCard({
  value,
  label,
  variant = "primary",
  className,
}: {
  value: string
  label: string
  /** secondary : chiffre au-dessus (pages projet). */
  variant?: "primary" | "secondary"
  className?: string
}) {
  return (
    <div className={cn("flex flex-col justify-center gap-3 p-6", className)}>
      {variant === "primary" ? (
        <>
          <p className="text-body-l-secondary">{label}</p>
          <p className="text-h2">{value}</p>
        </>
      ) : (
        <>
          <p className="text-h3">{value}</p>
          <p className="text-body-l-secondary">{label}</p>
        </>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Carte de compétence / service (« Feature Card »)                    */
/* ------------------------------------------------------------------ */
export function FeatureCard({
  icon: IconComponent,
  title,
  description,
  className,
}: {
  icon: Icon
  title: string
  description: string
  className?: string
}) {
  return (
    <div className={cn("flex flex-col justify-center gap-9 bg-ui-1 p-6", className)}>
      <IconComponent size={36} weight="fill" />
      <div className="flex flex-col gap-3">
        <h3 className="text-h4">{title}</h3>
        <p className="text-body-l-secondary max-w-[260px]">{description}</p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Carte projet (« Work Card ») : image plein cadre, titre en bas à droite */
/* ------------------------------------------------------------------ */
export function WorkCard({ work, className }: { work: Work; className?: string }) {
  return (
    <Link
      to={`/works/${work.slug}`}
      className={cn(
        "group/card relative flex h-[400px] w-full flex-col overflow-hidden rounded-[4px] desktop:h-[500px]",
        className,
      )}
    >
      {work.image1 && (
        <img
          src={work.image1.src}
          alt={work.image1.alt}
          loading="lazy"
          style={{ objectPosition: work.image1.position }}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
        />
      )}
      {/* Dégradé sombre pour garder les textes blancs lisibles, même sur une capture claire */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.45),transparent_30%,transparent_55%,rgba(0,0,0,0.65))]"
      />
      <div className="relative flex items-center justify-between gap-3 p-6">
        <p className="text-body-m text-ui-1">{work.timeline}</p>
        <Tag>{work.tools}</Tag>
      </div>
      <div className="relative flex flex-1 items-end justify-end p-9">
        <h3 className="text-h1 text-right text-ui-1">{work.title}</h3>
      </div>
    </Link>
  )
}

/** Classes Tailwind complètes (non générées dynamiquement) pour les couleurs d'étiquette. */
const tagColorClasses: Record<string, string> = {
  "beige-dark": "text-beige-dark",
  "blue-dark": "text-blue-dark",
  "purple-dark": "text-purple-dark",
  "red-dark": "text-red-dark",
  "green-dark": "text-green-dark",
  "beige-light": "bg-beige-light",
  "blue-light": "bg-blue-light",
  "purple-light": "bg-purple-light",
  "red-light": "bg-red-light",
  "green-light": "bg-green-light",
}

function PostTag({ post }: { post: BlogPost }) {
  return (
    <SmallTag
      className={cn(
        post.tagColor && tagColorClasses[post.tagColor],
        post.tagBgColor ? tagColorClasses[post.tagBgColor] : "bg-ui-2",
      )}
    >
      {post.tag}
    </SmallTag>
  )
}

/* ------------------------------------------------------------------ */
/* Grande carte article (« Blog Card L »)                              */
/* ------------------------------------------------------------------ */
export function BlogCardLarge({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className={cn(
        "group/card relative flex h-[300px] w-full flex-col justify-between overflow-hidden rounded-[4px] tablet:h-[500px]",
        // Sans image de couverture : fond noir pour garder le texte blanc lisible
        !post.image1 && "bg-text-primary",
        className,
      )}
    >
      {post.image1 && (
        <img
          src={post.image1.src}
          alt={post.image1.alt}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
        />
      )}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.45),transparent_30%,transparent_55%,rgba(0,0,0,0.65))]"
      />
      <div className="relative flex items-center justify-between gap-2.5 p-6">
        <p className="text-body-m text-ui-1">{post.readTime}</p>
        <PostTag post={post} />
      </div>
      <div className="relative flex justify-end p-9">
        <h3 className="text-h1 text-right text-ui-1">{post.title}</h3>
      </div>
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Petite carte article (« Blog Card M »)                              */
/* ------------------------------------------------------------------ */
export function BlogCardSmall({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className={cn(
        "group/card flex min-h-[250px] w-full flex-col justify-between gap-2.5 overflow-hidden rounded-[4px] bg-ui-1",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2.5 p-4">
        {post.image2 && (
          <div className="h-20 w-25 overflow-hidden rounded-[10px]">
            <img
              src={post.image1?.src ?? post.image2.src}
              alt={post.image1?.alt ?? post.image2.alt}
              loading="lazy"
              className="size-full scale-110 object-cover transition-transform duration-700 ease-out group-hover/card:scale-125"
            />
          </div>
        )}
        <PostTag post={post} />
      </div>
      <div className="flex justify-end p-6">
        <h3 className="text-h4 text-right">{post.title}</h3>
      </div>
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Témoignage (« Testimonial Card »)                                   */
/* ------------------------------------------------------------------ */
export function TestimonialCard({
  name,
  role,
  comment,
  avatar,
  className,
}: {
  name: string
  role?: string
  comment: string
  avatar?: string
  className?: string
}) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
  return (
    <figure className={cn("rounded-[10px] bg-ui-2 p-1.5", className)}>
      <div className="flex h-full flex-col gap-10.5 rounded-[4px] bg-ui-1 p-4">
        {avatar ? (
          <img src={avatar} alt={name} loading="lazy" className="size-10.5 rounded-full object-cover" />
        ) : (
          // Pas de photo : initiales sur fond gris
          <span
            aria-hidden
            className="text-body-m-bold flex size-10.5 items-center justify-center rounded-full bg-ui-2"
          >
            {initials}
          </span>
        )}
        <div className="flex flex-col gap-4">
          <div className="flex gap-1.5" aria-label="5 étoiles sur 5">
            {Array.from({ length: 5 }, (_, i) => (
              <StarIcon key={i} size={16} weight="fill" />
            ))}
          </div>
          <figcaption className="flex flex-col gap-1">
            <span className="text-body-l">{name}</span>
            {role && <span className="text-body-s text-text-secondary">{role}</span>}
          </figcaption>
          <blockquote className="text-body-m text-text-secondary">{comment}</blockquote>
        </div>
      </div>
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/* Carte de tarif (« Pricing Card ») avec option maintenance           */
/* ------------------------------------------------------------------ */

type Plan = {
  name: string
  price: string
  priceNote: string
  description: string
  option: { label: string; note: string }
  includedTitle: string
  included: string[]
  includedWithOption: string[]
  cta: { label: string; href: string }
}

export function PricingCard({ plan, className }: { plan: Plan; className?: string }) {
  const [withOption, setWithOption] = useState(false)

  return (
    <div className={cn("flex flex-col rounded-[4px] bg-ui-1 p-1.5", className)}>
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-col gap-4 p-3">
          <h3 className="text-h4">{plan.name}</h3>
          <p className="flex flex-wrap items-end gap-x-1.5 gap-y-0.5">
            <span className="text-[20px] leading-[1.2] font-semibold">{plan.price}</span>
            <span className="text-body-s text-text-secondary">{plan.priceNote}</span>
          </p>
          <p className="text-body-m max-w-[280px] text-text-secondary">{plan.description}</p>
        </div>

        <label className="flex cursor-pointer items-center justify-between gap-2.5 rounded-[10px] bg-ui-2 px-4 py-6">
          <span className="flex flex-col gap-1">
            <span className={cn("text-body-m transition-opacity", !withOption && "opacity-60")}>
              {plan.option.label}
            </span>
            <span className="text-body-s text-text-secondary">{plan.option.note}</span>
          </span>
          <input
            type="checkbox"
            className="peer sr-only"
            checked={withOption}
            onChange={(e) => setWithOption(e.target.checked)}
          />
          <span
            aria-hidden
            className={cn(
              "flex w-11 shrink-0 rounded-[20px] p-[3px] transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
              withOption ? "bg-text-primary" : "bg-text-secondary",
            )}
          >
            <span
              className={cn(
                "size-4 rounded-full bg-ui-1 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] transition-transform duration-300",
                withOption && "translate-x-[22px]",
              )}
            />
          </span>
        </label>
      </div>

      <div className="flex flex-col gap-3 p-3">
        <p className="text-body-s text-text-secondary">{plan.includedTitle}</p>
        <ul className="flex flex-col gap-3">
          {plan.included.map((item) => (
            <li key={item} className="text-body-m flex items-center gap-1.5">
              <PlusCircleIcon size={14} weight="fill" className="shrink-0" />
              {item}
            </li>
          ))}
          {/* Points de l'accompagnement : apparaissent quand l'option est cochée */}
          {withOption &&
            plan.includedWithOption.map((item) => (
              <li
                key={item}
                className="text-body-m flex animate-in items-center gap-1.5 duration-300 fade-in slide-in-from-top-1"
              >
                <PlusCircleIcon size={14} weight="fill" className="shrink-0 text-green-dark" />
                {item}
              </li>
            ))}
        </ul>
      </div>

      <div className="mt-auto p-3">
        <ButtonLink href={plan.cta.href} className="w-full">
          {plan.cta.label}
        </ButtonLink>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Question de FAQ (« FAQs Single ») dépliable                          */
/* ------------------------------------------------------------------ */
export function FaqItem({ faq, className }: { faq: Faq; className?: string }) {
  const [open, setOpen] = useState(Boolean(faq.open))

  return (
    <div className={cn("flex flex-col border-b-2 border-dashed-ui", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-6 text-left"
      >
        <span className="text-h4 flex-1">{faq.question}</span>
        <CaretDownIcon
          size={20}
          weight="bold"
          className={cn("shrink-0 transition-transform duration-300", open && "rotate-180")}
        />
      </button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <p className="text-body-l-secondary overflow-hidden">
          <span className="block pt-4.5">{faq.answer}</span>
        </p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Bandeau défilant (« Ticker ») : pause au survol                     */
/* ------------------------------------------------------------------ */
export type TickerItem = { label: string; logo: { path: string } }

export function Ticker({ items, direction = "left" }: { items: TickerItem[]; direction?: "left" | "right" }) {
  // Rangée doublée pour remplir la largeur, puis encore doublée pour boucler sans saut.
  const row = [...items, ...items]
  return (
    <div className="group/ticker flex h-[29px] w-full overflow-hidden">
      <div
        className="flex w-max shrink-0 gap-1.5 group-hover/ticker:[animation-play-state:paused]"
        style={{ animation: `ticker-${direction} 40s linear infinite` }}
      >
        {[...row, ...row].map((item, i) => (
          <Tag key={i} variant="secondary">
            <span className="inline-flex items-center gap-2">
              <svg role="img" viewBox="0 0 24 24" aria-hidden className="size-4 fill-ui-1">
                <path d={item.logo.path} />
              </svg>
              {item.label}
            </span>
          </Tag>
        ))}
      </div>
    </div>
  )
}
