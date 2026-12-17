// Page d'accueil — textes et images extraits de la page « Home » du site Framer,
// dans l'ordre des sections.
import {
  AppWindowIcon,
  ArrowsClockwiseIcon,
  ChalkboardTeacherIcon,
  ChatsTeardropIcon,
  DatabaseIcon,
  DeviceMobileIcon,
  GlobeIcon,
  MagnifyingGlassIcon,
  WrenchIcon,
  CirclesFourIcon,
  IntersectIcon,
  SphereIcon,
  SquaresFourIcon,
  StarFourIcon,
  StrategyIcon,
} from "@phosphor-icons/react"

import {
  siAxios,
  siCplusplus,
  siExpo,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siJavascript,
  siLinux,
  siMockserviceworker,
  siMui,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siReactrouter,
  siSwagger,
  siSwr,
  siTailwindcss,
  siTypescript,
  siVite,
} from "simple-icons"

import type { TickerItem } from "@/components/site/cards"
import type { AccentTitle, Faq } from "@/content/types"

export type Testimonial = {
  name: string
  role: string
  comment: string
  avatar?: string
  approved: boolean
}

import deskPoster from "@/assets/images/home/desk-poster.jpg"
import deskVideo from "@/assets/videos/desk.mp4"
import heroPortrait from "@/assets/images/home/hero-portrait.jpg"
import charbelThon from "@/assets/images/testimonials/charbel-thon.jpg"
import corneilleGbeaga from "@/assets/images/testimonials/corneille-gbeaga.jpg"

export const hero = {
  badge: {
    label: "Disponible pour de nouveaux projets",
    // Les avatars du badge sont ceux des témoignages publiés (voir `testimonials`).
  },
  title: {
    text: "Développeur Full Stack qui livre du code propre",
    accent: "et soigné.",
  } satisfies AccentTitle,
  description: "Du frontend au backend — je conçois des logiciels rapides, évolutifs et maintenables.",
  cta: { label: "Voir mes projets", href: "/#work" },
  stats: [
    { value: "~10", label: "Projets réalisés" },
    { value: "95%", label: "Satisfaction client" },
    { value: "2", label: "Années d’expérience" },
    { value: "20+", label: "Technologies maîtrisées" },
  ],
  image: {
    src: heroPortrait,
    alt: "Portrait de Péniel entouré des logos de sa stack : TypeScript, PostgreSQL, C++, VS Code, Linux",
  },
}

export const about = {
  tag: "À propos",
  /** Dans Framer, la fin de la citation (`quoteMuted`) est en gris secondaire. */
  quote:
    "« Je suis développeur Full Stack, passionné par la création de produits qui font la différence. J’aime concevoir des solutions élégantes à des problèmes complexes, en soignant à la fois ",
  quoteMuted: "la qualité du code et l’expérience utilisateur — de la première ligne au déploiement final. »",
}

export const features = {
  tag: "Compétences",
  title: { text: "Ce qui me", accent: "distingue." } satisfies AccentTitle,
  description: "Un mélange d’expertise technique et de vision produit, forgé par des années d’expérience concrète.",
  highlight: {
    /** Vidéo en boucle et sans son de Péniel à son bureau (l'image sert d'aperçu pendant le chargement). */
    video: {
      src: deskVideo,
      poster: deskPoster,
      label: "Péniel au travail à son bureau, entre ses deux écrans",
    },
    icon: SphereIcon,
    title: "Pensé pour évoluer",
    description:
      "Je construis des systèmes robustes et maintenables, conçus pour grandir avec votre produit — du MVP à des millions d’utilisateurs.",
    /** Les 3 bandeaux défilants (gauche, droite, gauche) : ma stack, avec les logos officiels. */
    tickerRows: [
      // Frontend
      [
        { label: "React", logo: siReact },
        { label: "TypeScript", logo: siTypescript },
        { label: "JavaScript", logo: siJavascript },
        { label: "Vite", logo: siVite },
        { label: "Tailwind CSS", logo: siTailwindcss },
        { label: "MUI", logo: siMui },
        { label: "React Router", logo: siReactrouter },
      ],
      // Mobile et backend
      [
        { label: "React Native", logo: siReact },
        { label: "Expo", logo: siExpo },
        { label: "Node.js", logo: siNodedotjs },
        { label: "Express", logo: siExpress },
        { label: "Prisma", logo: siPrisma },
        { label: "PostgreSQL", logo: siPostgresql },
        { label: "Swagger", logo: siSwagger },
      ],
      // Données, design et outils
      [
        { label: "Axios", logo: siAxios },
        { label: "SWR", logo: siSwr },
        { label: "MSW", logo: siMockserviceworker },
        { label: "Figma", logo: siFigma },
        { label: "Git", logo: siGit },
        { label: "GitHub", logo: siGithub },
        { label: "Linux", logo: siLinux },
        { label: "C++", logo: siCplusplus },
      ],
    ] satisfies TickerItem[][],
  },
  cards: [
    {
      icon: IntersectIcon,
      title: "Code propre",
      description:
        "Du code lisible, testé et documenté que d’autres développeurs apprécieront si vous êtes une startup ou que vous travaillez avec d’autres développeurs.",
    },
    {
      icon: StrategyIcon,
      title: "Stratégie produit",
      description:
        "La construction d’un produit passe par des étapes d’analyse et de conception pointues où vous êtes assisté et conseillé. Créons des fonctionnalités qui vous démarquent.",
    },
    {
      icon: SquaresFourIcon,
      title: "Impact & Vision",
      description:
        "Une app, c’est surtout une histoire, une vision, un univers entier à votre image. Le code compte autant que votre design et nous pouvons travailler à l’améliorer.",
    },
  ],
}

export const services = {
  tag: "Services",
  title: {
    text: "Comment je donne vie à vos",
    accent: "idées.",
  } satisfies AccentTitle,
  description: "Voici les services que je propose et les principes qui guident mon travail avec chaque client.",
  cards: [
    {
      icon: SphereIcon,
      title: "Développement Frontend",
      description:
        "Des interfaces responsives et modernes avec React, TypeScript et Tailwind, qui respectent votre identité.",
    },
    {
      icon: IntersectIcon,
      title: "Backend & API",
      description: "Conception d’API REST et GraphQL robustes avec Node.js, Django ou la stack de votre choix.",
    },
    {
      icon: SquaresFourIcon,
      title: "Bases de données & DevOps",
      description: "PostgreSQL, MongoDB, Docker, CI/CD — une infrastructure fiable dès le premier jour.",
    },
    {
      icon: ChatsTeardropIcon,
      title: "Développement mobile",
      description: "Des applications multiplateformes avec React Native, publiées sur iOS et Android.",
    },
    {
      icon: CirclesFourIcon,
      title: "Projets Full Stack",
      description: "Une prise en charge de bout en bout, de l’architecture au déploiement et à la maintenance.",
    },
    {
      icon: StarFourIcon,
      title: "Revue de code & mentorat",
      description:
        "J’aide les équipes à livrer un code plus propre grâce à des revues structurées et un accompagnement.",
    },
  ],
}

/** Les 4 premiers projets du CMS (`works`) s'affichent en grille 2 × 2. */
export const workSection = {
  tag: "Projets",
  title: {
    text: "Un aperçu de mes projets les plus",
    accent: "récents.",
  } satisfies AccentTitle,
  cta: { label: "Tout voir", href: "/works" },
  count: 4,
}

export const testimonials = {
  tag: "Témoignages",
  title: {
    text: "Ce que disent ceux avec qui",
    accent: "je travaille.",
  } satisfies AccentTitle,
  description: "Les retours de clients, d’associés et d’employeurs avec qui j’ai eu le plaisir de travailler.",
  /**
   * Avis de personnes réelles : un avis ne s'affiche que si `approved` vaut true,
   * c'est-à-dire une fois que la personne a validé (ou rédigé) son texte.
   * Tant qu'aucun avis n'est validé, la section est masquée.
   * Pour ajouter une photo : `avatar: import depuis @/assets/images/testimonials/…`.
   */
  items: [
    {
      name: "Marius DJOMAKI",
      role: "CEO de Rouge Gorge Tech",
      // Proposition à faire valider par Marius DJOMAKI.
      comment:
        "Péniel a su transformer nos besoins, éparpillés entre WhatsApp, appels et fichiers, en un cahier des charges clair puis en une plateforme pensée pour nos clients. Il explique ses choix simplement et livre étape par étape, ce qui nous a permis de valider chaque brique avant de passer à la suivante.",
      approved: true,
    },
    {
      name: "Charbel THON",
      avatar: charbelThon,
      role: "Co-porteur du projet Kalè",
      // Proposition à faire valider par Charbel THON.
      comment:
        "Travailler avec Péniel sur Kalè, c’est avoir un partenaire qui pense à l’utilisateur avant de penser au code. Il a conçu les écrans dans Figma, puis développé l’application avec sa propre bibliothèque de composants pour ne rien laisser au hasard dans l’expérience.",
      approved: true,
    },
    {
      name: "Corneille GBEAGA",
      avatar: corneilleGbeaga,
      role: "Analyste-programmeur Java / Spring Boot, employeur actuel",
      // Proposition à faire valider par Corneille GBEAGA.
      comment:
        "Sur Kobinoo, Péniel a pris en charge la conception de l’interface et tout le développement frontend. Il est rigoureux, autonome et soucieux du détail : le tableau de bord qu’il a construit rend des données financières complexes lisibles en un coup d’œil.",
      approved: true,
    },
  ] as Testimonial[],
}

/** 1 grande carte + 4 petites, prises dans l'ordre du CMS (`blogPosts`). */
export const blogSection = {
  tag: "Blog",
  title: {
    text: "Les dernières réflexions de mon",
    accent: "blog.",
  } satisfies AccentTitle,
  cta: { label: "Tout voir", href: "/blog" },
  count: 5,
}

export const pricing = {
  tag: "Tarifs",
  title: {
    text: "Un tarif juste pour",
    accent: "chaque projet.",
  } satisfies AccentTitle,
  description:
    "Chaque projet est différent : après un premier échange, je vous envoie un devis clair et détaillé, sans frais cachés.",
  /** Services affichés autour de la carte « Votre projet » dans l'illustration. */
  services: [
    { label: "Application mobile", icon: DeviceMobileIcon },
    { label: "Application web", icon: AppWindowIcon },
    { label: "Site web", icon: GlobeIcon },
    { label: "Refonte", icon: ArrowsClockwiseIcon },
    { label: "Backend & API", icon: DatabaseIcon },
    { label: "Revue de code", icon: MagnifyingGlassIcon },
    { label: "Mentorat", icon: ChalkboardTeacherIcon },
    { label: "Maintenance", icon: WrenchIcon },
  ],
  illustration: {
    title: "Votre projet",
    steps: ["Appel découverte", "Devis sur mesure", "Développement", "Livraison"],
  },
  plan: {
    name: "Projet sur mesure",
    price: "Sur devis",
    priceNote: "après un appel découverte",
    description: "Un développeur full stack dédié à votre produit, de la conception au déploiement.",
    option: {
      label: "Accompagnement après livraison",
      note: "Durée et contenu définis ensemble, selon vos besoins.",
    },
    includedTitle: "Ce qui est inclus",
    /** Icône Phosphor « PlusCircle » (remplissage) devant chaque point. */
    included: [
      "Conception et développement frontend & backend",
      "API REST / GraphQL sur mesure",
      "Base de données & déploiement CI/CD",
      "Code testé et documenté",
      "Point d’avancement chaque semaine",
    ],
    /** Points ajoutés quand l'option d'accompagnement est cochée. */
    includedWithOption: [
      "Corrections de bugs après la mise en ligne",
      "Mises à jour et petites évolutions",
      "Suivi et support sur la période convenue",
    ],
    cta: { label: "Demander un devis", href: "/contact" },
  },
}

export const faqs = {
  tag: "FAQ",
  title: {
    text: "Des questions ? J’ai les",
    accent: "réponses.",
  } satisfies AccentTitle,
  description:
    "Tout ce qu’il faut savoir pour travailler avec moi — des réponses rapides aux questions les plus fréquentes.",
  /** Colonne gauche puis colonne droite dans Framer. */
  left: [
    {
      question: "Quelle est votre méthode de travail ?",
      answer:
        "Je commence par comprendre vos objectifs et vos besoins, puis j’enchaîne planification, architecture, développement, tests et déploiement. Je communique clairement tout au long du projet pour éviter les mauvaises surprises.",
      open: true,
    },
    {
      question: "Combien de temps dure un projet type ?",
      answer:
        "Cela dépend du périmètre. Une landing page peut être prête en quelques jours, tandis qu’une application web full stack peut prendre plusieurs semaines. Je fournis toujours une estimation honnête du planning dès le départ.",
    },
    {
      question: "Avec quelles technologies travaillez-vous ?",
      answer:
        "Je travaille avec React, Next.js, Node.js, TypeScript, Python, PostgreSQL, MongoDB, Docker, et plus encore. Je choisis la stack adaptée à chaque projet plutôt que d’imposer une solution unique.",
    },
  ] satisfies Faq[],
  right: [
    {
      question: "Travaillez-vous à distance ?",
      answer:
        "Oui, 100 % de mon travail se fait à distance. Je collabore facilement sur différents fuseaux horaires grâce à Slack, Notion, GitHub et la visio.",
      open: true,
    },
    {
      question: "Pouvez-vous reprendre mon code existant ?",
      answer:
        "Absolument. J’ai l’habitude de rejoindre des projets en cours, de m’approprier du code existant et de l’améliorer ou de l’étendre sans casser ce qui fonctionne déjà.",
    },
    {
      question: "Proposez-vous un suivi après la mise en ligne ?",
      answer:
        "Oui. Je propose des forfaits de maintenance et de support pour que vous puissiez compter sur moi après la mise en production — corrections de bugs, mises à jour et petites améliorations incluses.",
    },
  ] satisfies Faq[],
}
