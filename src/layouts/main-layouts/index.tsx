import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { ReactLenis, useLenis } from "lenis/react"
import "lenis/dist/lenis.css"

import { Footer } from "@/components/site/Footer"
import { Navbar } from "@/components/site/Navbar"

/** Hauteur de la barre de navigation fixe, à laisser libre au-dessus d'une ancre. */
const NAV_OFFSET = -100

/** Remonte en haut à chaque page, ou défile en douceur jusqu'à l'ancre (#work, #faqs…). */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return
    if (hash) {
      // Laisse le temps à la page (chargée en différé) de s'afficher.
      const id = window.setTimeout(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (target) lenis.scrollTo(target, { offset: NAV_OFFSET })
      }, 100)
      return () => window.clearTimeout(id)
    }
    lenis.scrollTo(0, { immediate: true })
  }, [lenis, pathname, hash])

  return null
}

/** Gabarit commun (« Layout Templates/Navigation » de Framer). */
export default function MainLayout() {
  return (
    // Défilement adouci (Lenis), comme le composant « Smooth Scroll » de Framer
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      <div className="relative min-h-svh overflow-x-clip bg-ui-1">
        <ScrollManager />
        <Navbar />

        {/* Lignes pointillées verticales qui encadrent le contenu (1200 px max) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-full max-w-[1200px] -translate-x-1/2 border-x-2 border-dashed-ui"
        />

        <div className="mx-auto max-w-[1200px]">
          <Outlet />
          <Footer />
        </div>

        {/* Flou progressif en bas de l'écran (« Blur Gradient ») */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-20 backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,transparent,black)]"
        />
      </div>
    </ReactLenis>
  )
}
