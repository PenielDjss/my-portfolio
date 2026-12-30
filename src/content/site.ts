// Navigation, pied de page et liens sociaux — extraits des composants Framer
// « Navigation Bar » et « Footer ».
import type { AccentTitle, Link } from "@/content/types"

export const site = {
  name: "Péniel Djossou",
  /** Adresse publique du site (canonique, aperçus de partage). */
  url: "https://dev.penieldjossou.com",
  seo: {
    /** Titre complet de l'accueil ; les autres pages affichent « Titre | Péniel Djossou ». */
    title: "Péniel Djossou — Développeur Full Stack à Cotonou, Bénin",
    description:
      "Portfolio de Péniel Orman Djossou, développeur Full Stack à Cotonou : applications web et mobiles rapides, évolutives et maintenables (Ezima, Kalè, Kobinoo).",
  },
}

/** Coordonnées publiques de Péniel, affichées sur la page Contact. */
export const contact = {
  email: "penielorman@gmail.com",
  phone: { label: "+229 01 54 06 28 29", href: "tel:+2290154062829" },
}

export const navigation = {
  /** Le logo (icône Phosphor « Stack ») renvoie vers le haut de l'accueil. */
  logoHref: "/#hero",
  links: [
    { label: "Projets", href: "/works" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies Link[],
  cta: { label: "Discutons", href: "/contact" } satisfies Link,
}

export const footer = {
  title: { text: "Conçu avec", accent: "soin." } satisfies AccentTitle,
  newsletter: {
    description: "Recevez les dernières actus tech et design directement dans votre boîte mail.",
    placeholder: "john.doe@email.com",
    submitLabel: "S’inscrire",
  },
  /** Profils de Péniel (icônes Phosphor). */
  socials: [
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/p%C3%A9niel-djossou-86342134a/" },
    { label: "X", icon: "x", href: "https://x.com/PenielOrman" },
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/pniel_djss/" },
  ],
  columns: [
    {
      title: "Navigation",
      links: [
        { label: "Accueil", href: "/#hero" },
        { label: "Projets", href: "/works" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    // Colonne « Informations » (politique de confidentialité, mentions légales) masquée :
    // les pages légales sont encore le texte anglais du modèle. À réafficher une fois réécrites.
  ] satisfies { title: string; links: Link[] }[],
  copyright: "Copyright © 2026 Péniel",
  /** Grand texte en bas du pied de page. */
  bigName: "Péniel",
}
