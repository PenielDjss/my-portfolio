// Textes des autres pages Framer : Projets, Blog, Contact, 404 et pages de détail.
import { contact } from "@/content/site"
import type { AccentTitle } from "@/content/types"

export const worksPage = {
  title: {
    text: "Un aperçu de mes projets les plus",
    accent: "récents.",
  } satisfies AccentTitle,
  description: "Des applications web et mobiles performantes, pensées pour leurs utilisateurs.",
  pageSize: 4,
  loadMoreLabel: "Voir plus",
}

export const workDetailPage = {
  ctaLabel: "En savoir plus",
  visitLabel: "Voir le projet en ligne",
  stackTitle: "Stack technique",
  next: {
    tag: "Projet suivant",
    title: {
      text: "Découvrez d’autres",
      accent: "projets.",
    } satisfies AccentTitle,
    cta: { label: "Tout voir", href: "/works" },
    count: 2,
  },
}

export const blogPage = {
  title: {
    text: "Les dernières réflexions de mon",
    accent: "blog.",
  } satisfies AccentTitle,
  description: "Réflexions, retours d’expérience et coulisses de mon travail de développeur.",
  pageSize: 4,
  loadMoreLabel: "Voir plus",
  /** Affiché tant qu'aucun article n'est publié. */
  empty: {
    title: "Les prochaines réflexions arrivent bientôt.",
    description:
      "J’y partagerai mes retours d’expérience sur Ezima, Kalè et Kobinoo : l’IA au service des ERP, l’UX du paiement mobile en Afrique, le développement frontend sans attendre le backend…",
    cta: { label: "En attendant, voir mes projets", href: "/works" },
  },
}

export const blogDetailPage = {
  ctaLabel: "Commencer la lecture",
  next: {
    tag: "Article suivant",
    title: {
      text: "Découvrez d’autres",
      accent: "articles.",
    } satisfies AccentTitle,
    cta: { label: "Tout voir", href: "/blog" },
    count: 2,
  },
}

export const contactPage = {
  tag: "Contact",
  title: { text: "Toujours prêt à", accent: "échanger." } satisfies AccentTitle,
  description: "Besoin d’aide ? Consultez la FAQ pour des réponses rapides ou écrivez-moi directement.",
  cards: [
    {
      icon: "phone",
      title: "Appelez-moi",
      description: "Je suis à votre écoute pour vous aider à concrétiser vos projets.",
      link: { label: contact.phone.label, href: contact.phone.href },
    },
    {
      icon: "email",
      title: "Écrivez-moi",
      description: "Une idée, un projet ou une question ? Je réponds à tous les messages.",
      link: { label: contact.email, href: `mailto:${contact.email}` },
    },
    {
      icon: "faq",
      title: "FAQ",
      description: "Des réponses rapides aux questions les plus fréquentes.",
      link: { label: "Voir la FAQ", href: "/contact#faqs" },
    },
  ],
  form: {
    fields: {
      name: { label: "Nom*", placeholder: "John Doe" },
      email: { label: "E-mail*", placeholder: "john.doe@email.com" },
      request: {
        label: "Demande*",
        placeholder: "Choisir…",
        options: [
          { value: "Site ou application web", label: "Site ou application web" },
          { value: "Backend & API", label: "Backend & API" },
          { value: "Application mobile", label: "Application mobile" },
          { value: "Projet full stack", label: "Projet full stack" },
          { value: "Revue de code & mentorat", label: "Revue de code & mentorat" },
          { value: "Autre demande", label: "Autre demande" },
        ],
      },
      message: { label: "Message*", placeholder: "Votre message..." },
    },
    submitLabel: "Envoyer",
    /** Le formulaire ouvre la messagerie du visiteur avec le message prérempli, adressé à `contact.email`. */
    note: "Le bouton ouvre votre messagerie avec le message déjà rédigé : il ne reste plus qu’à l’envoyer.",
  },
  /**
   * Dans Framer, la FAQ de Contact est encore celle du modèle (en anglais).
   * On réutilise la FAQ française de l'accueil (`faqs` dans `home.ts`).
   */
  faqDescription: "Tout ce qu’il faut savoir — des réponses rapides aux questions les plus fréquentes.",
}

export const notFoundPage = {
  tag: "404 - page introuvable",
  title: { text: "Vous vous êtes", accent: "égaré." } satisfies AccentTitle,
  description: "On dirait que cette page n’existe plus.",
  cta: { label: "Retour à l’accueil", href: "/" },
}
