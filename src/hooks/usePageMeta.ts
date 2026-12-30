import { useEffect } from "react"
import { useLocation } from "react-router-dom"

import { site } from "@/content/site"

export type PageMeta = {
  /** Titre de la page, suivi de « | Péniel Djossou ». Sans titre : titre complet de l'accueil. */
  title?: string
  /** Description pour Google et les aperçus de partage (coupée à environ 160 caractères). */
  description?: string
  /** Exclut la page des résultats de recherche (404, pages non finalisées). */
  noindex?: boolean
}

/** Coupe un texte à environ `max` caractères sans couper un mot. */
function clip(text: string, max = 160) {
  if (text.length <= max) return text
  return text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[\s,;:—-]+$/, "") + "…"
}

/** Crée la balise si elle n'existe pas encore dans le <head>, puis renvoie-la. */
function headTag<T extends HTMLElement>(selector: string, create: () => T): T {
  const existing = document.head.querySelector<T>(selector)
  if (existing) return existing
  const tag = create()
  document.head.appendChild(tag)
  return tag
}

function setMeta(attribute: "name" | "property", key: string, content: string) {
  headTag(`meta[${attribute}="${key}"]`, () => {
    const meta = document.createElement("meta")
    meta.setAttribute(attribute, key)
    return meta
  }).setAttribute("content", content)
}

/**
 * Titre, description, adresse canonique et indexation propres à chaque page.
 * Passer `null` tant que le contenu n'est pas connu (page de détail introuvable) :
 * la page 404 affichée à la place applique alors ses propres valeurs.
 */
export function usePageMeta(meta: PageMeta | null) {
  const { pathname } = useLocation()
  const title = meta?.title
  const description = meta?.description
  const noindex = meta?.noindex
  const ready = meta !== null

  useEffect(() => {
    if (!ready) return
    const fullTitle = title ? `${title} | ${site.name}` : site.seo.title
    const fullDescription = clip(description ?? site.seo.description)
    const url = site.url + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""))

    document.title = fullTitle
    setMeta("name", "description", fullDescription)
    setMeta("property", "og:title", fullTitle)
    setMeta("property", "og:description", fullDescription)
    setMeta("property", "og:url", url)
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow")
    headTag('link[rel="canonical"]', () => {
      const link = document.createElement("link")
      link.rel = "canonical"
      return link
    }).href = url
  }, [ready, title, description, noindex, pathname])
}
