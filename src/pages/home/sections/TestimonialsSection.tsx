import { TestimonialCard } from "@/components/site/cards"
import { Section } from "@/components/site/Section"
import { SectionHeader } from "@/components/site/SectionHeader"
import { testimonials } from "@/content/home"
import { cn } from "@/lib/utils"

/**
 * Desktop : en-tête collant au centre, cartes en zigzag qui défilent par-dessus
 * (positions reprises de Framer, 380 px d'écart vertical). Tablette / mobile : grille simple.
 */
const desktopPositions = [
  "desktop:top-0 desktop:left-0",
  "desktop:top-[380px] desktop:left-1/2 desktop:-translate-x-1/2",
  "desktop:top-[760px] desktop:right-0",
  "desktop:top-[1140px] desktop:left-1/2 desktop:-translate-x-1/2",
  "desktop:top-[1520px] desktop:left-0",
  "desktop:top-[1900px] desktop:right-0",
]

export function TestimonialsSection() {
  // Seuls les avis validés par leurs auteurs sont publiés.
  const items = testimonials.items.filter((item) => item.approved)
  if (items.length === 0) return null

  // Hauteur du zigzag : dernière position + hauteur d'une carte
  const desktopHeight = (items.length - 1) * 380 + 330

  return (
    <Section>
      <SectionHeader
        tag={testimonials.tag}
        title={testimonials.title}
        description={testimonials.description}
        className="max-w-[1120px] desktop:sticky desktop:top-35"
      />

      <div
        style={{ "--zigzag-h": `${desktopHeight}px` } as React.CSSProperties}
        className="grid w-full max-w-[1120px] grid-cols-1 gap-1.5 tablet:grid-cols-2 desktop:relative desktop:block desktop:h-(--zigzag-h)"
      >
        {items.map((item, i) => (
          <TestimonialCard
            key={item.name}
            {...item}
            className={cn("desktop:absolute desktop:z-10 desktop:w-100", desktopPositions[i % desktopPositions.length])}
          />
        ))}
      </div>
    </Section>
  )
}
