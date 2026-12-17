import { useState } from "react"
import { useLenis } from "lenis/react"
import Lightbox from "yet-another-react-lightbox"
import Captions from "yet-another-react-lightbox/plugins/captions"
import Counter from "yet-another-react-lightbox/plugins/counter"
import Zoom from "yet-another-react-lightbox/plugins/zoom"
import "yet-another-react-lightbox/styles.css"
import "yet-another-react-lightbox/plugins/captions.css"
import "yet-another-react-lightbox/plugins/counter.css"

import type { CmsImage } from "@/content/types"

/**
 * Agrandissement des captures d'une page (projets, certificats) : clic pour ouvrir,
 * zoom à la molette, au pincement ou au double-clic, flèches pour passer d'une image
 * à l'autre, Échap pour fermer.
 */
export function useImageLightbox(images: CmsImage[]) {
  const [index, setIndex] = useState(-1)
  const lenis = useLenis()

  // Le défilement adouci (Lenis) capterait la molette : on le suspend pendant l'agrandissement.
  const close = () => {
    setIndex(-1)
    lenis?.start()
  }
  const open = (src: string) => {
    const i = images.findIndex((image) => image.src === src)
    if (i === -1) return
    lenis?.stop()
    setIndex(i)
  }

  const lightbox = (
    <Lightbox
      open={index >= 0}
      index={Math.max(index, 0)}
      close={close}
      slides={images.map((image) => ({ src: image.src, alt: image.alt, description: image.alt }))}
      plugins={[Zoom, Captions, Counter]}
      zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
      captions={{ descriptionTextAlign: "center" }}
      counter={{ container: { style: { top: 0, bottom: "unset" } } }}
      carousel={{ finite: images.length <= 1 }}
      render={images.length <= 1 ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
      labels={{
        Previous: "Image précédente",
        Next: "Image suivante",
        Close: "Fermer",
        "Zoom in": "Zoomer",
        "Zoom out": "Dézoomer",
        Lightbox: "Visionneuse d’images",
      }}
    />
  )

  return { open, lightbox }
}
