// Types partagés par les contenus extraits du site Framer.

/** Titre avec un mot d'accent final en Instrument Serif italique (classe `text-accent-serif`). */
export type AccentTitle = {
  text: string
  accent: string
}

export type CmsImage = {
  src: string
  alt: string
  /** Cadrage de l'image quand elle est recadrée (CSS object-position), ex. "left top". */
  position?: string
  /** "contain" : image affichée en entier (document, certificat) au lieu d'être recadrée. */
  fit?: "contain"
}

/** Bloc de texte riche issu du CMS Framer (titres h3 et paragraphes). */
export type RichBlock = {
  tag: "h3" | "p"
  children: { text: string; bold?: boolean; href?: string }[]
}

/** Couleurs d'accent du thème (voir `src/index.css`). */
export type AccentColor =
  | "beige-dark"
  | "beige-light"
  | "blue-dark"
  | "blue-light"
  | "purple-dark"
  | "purple-light"
  | "red-dark"
  | "red-light"
  | "green-dark"
  | "green-light"

/** Technologie utilisée sur un projet (logo issu de simple-icons). */
export type Tech = {
  name: string
  icon?: { path: string; hex: string }
  /** À quoi elle a servi dans le projet. */
  usage: string
}

export type Link = {
  label: string
  href: string
}

export type Faq = {
  question: string
  answer: string
  /** Ouverte par défaut, comme dans Framer. */
  open?: boolean
}
