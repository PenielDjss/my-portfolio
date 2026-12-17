import { useEffect, useRef } from "react"

import { AccentHeading } from "@/components/site/AccentHeading"
import { ButtonLink } from "@/components/site/ButtonLink"
import { StatsCard } from "@/components/site/cards"
import { hero, testimonials } from "@/content/home"
import { cn } from "@/lib/utils"

// Badge : les personnes qui ont laissé un témoignage, photos d’abord
const badgePeople = testimonials.items
  .filter((item) => item.approved)
  .sort((a, b) => Number(Boolean(b.avatar)) - Number(Boolean(a.avatar)))
  .slice(0, 3)

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

const appear = "animate-in fade-in fill-mode-both duration-700 ease-out"

/**
 * Effet repris de Framer : la photo démarre zoomée à 110 % et revient à 100 %
 * pendant les 600 premiers pixels de défilement après son entrée dans l'écran.
 */
function useZoomOutOnScroll() {
  const frame = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      image.current?.style.setProperty("transform", "none")
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      if (!frame.current || !image.current) return
      const progress = Math.min(1, Math.max(0, (window.innerHeight - frame.current.getBoundingClientRect().top) / 600))
      image.current.style.transform = `scale(${1.1 - 0.1 * progress})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return { frame, image }
}

/**
 * Parallaxe inspirée de Framer, adoucie : le bloc de texte défile à 85 % de la vitesse
 * de la page (Framer : 70 %, jugé trop fort). Les chiffres défilent normalement pour
 * rester lisibles au lieu de passer sous la photo.
 */
function useParallax(speed = 0.85) {
  const header = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    const update = () => {
      raf = 0
      // Inutile de calculer une fois le hero sorti de l'écran
      const offset = Math.min(window.scrollY, window.innerHeight * 1.5) * (1 - speed)
      if (header.current) header.current.style.transform = `translate3d(0, ${offset}px, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
    }
  }, [speed])

  return header
}

export function HeroSection() {
  const { frame: imageFrame, image } = useZoomOutOnScroll()
  const headerRef = useParallax()

  return (
    <section
      id="hero"
      className="flex flex-col items-center gap-13 overflow-hidden pt-35 pb-10 tablet:pt-60 tablet:pb-25"
    >
      <div
        ref={headerRef}
        className="flex w-full flex-col items-center gap-6 px-5 text-center will-change-transform tablet:px-10"
      >
        {/* Badge « Disponible » avec les 3 avatars qui se chevauchent */}
        <div className={cn(appear, "slide-in-from-top-5 rounded-3xl border-2 border-dashed-ui p-0.5")}>
          <div className="flex items-center gap-2 rounded-[18px] bg-ui-1 py-0.5 pr-0.5 pl-3">
            <span className="text-body-m-bold">{hero.badge.label}</span>
            <span className="relative flex h-8 w-20 items-center">
              {badgePeople.map((person, i) => (
                <span
                  key={person.name}
                  className="absolute rounded-2xl bg-ui-1 p-0.5 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]"
                  style={{ left: i * 24 }}
                >
                  {person.avatar ? (
                    <img src={person.avatar} alt={person.name} className="size-7 rounded-full object-cover" />
                  ) : (
                    <span
                      title={person.name}
                      className="flex size-7 items-center justify-center rounded-full bg-ui-2 text-[10px] font-semibold"
                    >
                      {initials(person.name)}
                    </span>
                  )}
                </span>
              ))}
            </span>
          </div>
        </div>

        <AccentHeading
          as="h1"
          title={hero.title}
          className={cn(appear, "slide-in-from-bottom-5 max-w-[520px] delay-100")}
        />
        <p className={cn(appear, "text-body-l-secondary slide-in-from-bottom-5 max-w-[360px] delay-200")}>
          {hero.description}
        </p>
        <ButtonLink href={hero.cta.href} className={cn(appear, "slide-in-from-bottom-5 delay-300")}>
          {hero.cta.label}
        </ButtonLink>
      </div>

      <div className="flex w-full flex-col items-center gap-5 tablet:gap-10">
        <div className="grid w-full grid-cols-1 border-y-2 border-dashed-ui px-5 tablet:grid-cols-2 tablet:px-10 desktop:grid-cols-4">
          {hero.stats.map((stat, i) => (
            <StatsCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              className={cn(
                "border-dashed-ui",
                // Séparateurs verticaux entre les colonnes, comme dans Framer
                i < hero.stats.length - 1 && "max-tablet:border-b-2 desktop:border-r-2",
                i % 2 === 0 && "tablet:max-desktop:border-r-2",
                i < 2 && "tablet:max-desktop:border-b-2",
              )}
            />
          ))}
        </div>
        <div className="w-full px-5 tablet:px-10">
          <div ref={imageFrame} className="h-[400px] overflow-hidden rounded-[10px] tablet:h-[600px]">
            <img
              ref={image}
              src={hero.image.src}
              alt={hero.image.alt}
              className="size-full scale-110 object-cover will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
