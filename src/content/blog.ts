// Articles du blog. S’il n’y en a aucun, la page Blog affiche « à venir »
// et la section Blog de l’accueil est masquée.
// tagColor / tagBgColor = noms des couleurs du thème (ex. `text-blue-dark`, `bg-blue-light`).
import type { AccentColor, CmsImage, RichBlock } from "@/content/types"

import agentsCover from "@/assets/images/blog/agents-ia-cover.jpg"
import certificat from "@/assets/images/blog/ibm-bob-hackathon-certificat.jpg"
import siraCover from "@/assets/images/blog/sira-cli-cover.jpg"

const p = (text: string): RichBlock => ({ tag: "p", children: [{ text }] })
const h3 = (text: string): RichBlock => ({ tag: "h3", children: [{ text }] })

export type BlogPost = {
  slug: string
  title: string
  about: string
  tag: string
  tagColor: AccentColor | null
  tagBgColor: AccentColor | null
  readTime: string
  image1: CmsImage | null
  image2: CmsImage | null
  /** Image facultative affichée à la fin de l’article. */
  image3?: CmsImage
  content1: RichBlock[]
  content2: RichBlock[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: "agents-ia-workflow-developpeur",
    title: "Les agents IA dans la vie d’un développeur",
    about:
      "Ce que j’ai appris en participant au hackathon IBM cette année, et pourquoi savoir intégrer l’IA dans son workflow devient une compétence à part entière.",
    tag: "IA",
    tagColor: "purple-dark",
    tagBgColor: "purple-light",
    readTime: "6 min de lecture",
    image1: {
      src: agentsCover,
      alt: "Logos de Claude, IBM Bob, ChatGPT et Gemini sur un fond bleu abstrait",
    },
    image2: { src: siraCover, alt: "Couverture de Sira-CLI, par PenielDjss" },
    image3: {
      src: certificat,
      alt: "Certificat de réussite lablab.ai de l’IBM Bob Hackathon décerné à Péniel Orman Djossou, du 15 au 17 mai 2026",
      fit: "contain",
    },
    content1: [
      h3("L’IA n’est plus un gadget dans l’éditeur"),
      p(
        "Il y a encore peu de temps, l’IA dans le quotidien d’un développeur se résumait à de l’autocomplétion un peu plus intelligente. Aujourd’hui, on parle d’agents : des assistants capables de lire un projet, de proposer un plan, d’écrire du code, de lancer des commandes et de corriger leurs propres erreurs. Le changement est profond. La question n’est plus de savoir si l’IA sait coder, mais comment travailler avec elle sans perdre en qualité ni en compréhension de ce que l’on livre.",
      ),
      h3("Un hackathon pour passer de la théorie à la pratique"),
      p(
        "Du 15 au 17 mai 2026, j’ai participé à l’IBM Bob Hackathon organisé par lablab.ai. Le principe : trois jours pour imaginer, construire et soumettre une solution reposant sur l’IA d’IBM, avec watsonx et Bob, l’assistant de développement d’IBM, aux côtés d’outils comme Claude Code. J’y ai participé en solo, ce qui oblige à tout faire soi-même : cadrer l’idée, choisir l’architecture, développer, tester et présenter. C’est exactement le genre d’exercice qui montre ce que l’IA change vraiment dans une journée de travail, et ce qu’elle ne change pas.",
      ),
      h3("Ce que l’IA fait bien… et ce qu’elle ne fait pas à notre place"),
      p(
        "Bien utilisé, un agent fait gagner un temps considérable sur tout ce qui est répétitif ou mécanique : générer une base de code, écrire des tests, migrer un fichier, documenter une fonction, explorer une bibliothèque que l’on ne connaît pas. En revanche, il ne remplace ni le jugement ni la responsabilité. C’est toujours au développeur de comprendre le besoin, de trancher entre deux solutions, de relire chaque modification et d’assumer ce qui part en production.",
      ),
      h3("Intégrer l’IA dans son workflow, concrètement"),
      p(
        "Avec le recul, quelques habitudes font toute la différence. Donner du contexte : un agent qui connaît les conventions du projet, son architecture et ses contraintes produit un code bien plus juste. Découper le travail en petites tâches vérifiables plutôt que de tout demander d’un coup. Relire chaque changement comme on relirait le code d’un collègue. Et garder la main sur les décisions importantes : l’architecture, la sécurité, les données. L’IA devient alors un coéquipier rapide, pas un pilote automatique.",
      ),
      h3("Le problème : on perd du temps avant d’écrire la première ligne utile"),
      p(
        "Chaque nouveau projet commence par les mêmes étapes : choisir une stack, créer la structure, configurer TypeScript, installer les dépendances, écrire la documentation de départ. C’est répétitif, et le choix de la stack prend souvent plus de temps qu’il ne devrait. Surtout, la plupart des projets ne sont pas prêts pour l’IA : rien n’explique à un assistant comment le projet est organisé, quelles conventions suivre ou quelle architecture respecter. Résultat : un démarrage lent et des agents qui travaillent à l’aveugle.",
      ),
    ],
    content2: [
      h3("Ma réponse : Sira-CLI"),
      p(
        "Pour ce hackathon, j’ai construit Sira-CLI, un outil en ligne de commande qui fait passer de l’idée à un projet prêt à coder en quelques secondes. Il génère la structure complète du projet, une stack préconfigurée, une architecture qui suit les bonnes pratiques et, c’est là sa particularité, des fichiers de contexte pensés pour les assistants IA.",
      ),
      p(
        "Sira propose deux modes. En mode manuel, on choisit un template et le projet est généré immédiatement. En mode agent, on décrit son projet en langage naturel : l’IA, propulsée par watsonx.ai, comprend l’intention, recommande la stack la plus adaptée avec un score de confiance, affiche son raisonnement en temps réel, puis génère le projet automatiquement.",
      ),
      p(
        "Les templates sont prêts pour la production et portent des noms de divinités grecques : HERMÈS pour React, Vite et TypeScript, APOLLON pour Next.js, ARÈS pour Node.js, ATHÉNA pour Django et HÉRA pour Flask. Chaque projet généré embarque une couche de contexte pour l’IA, avec les fichiers CLAUDE.md, AGENTS.md, .cursorrules et PROJECT.md. N’importe quel assistant comprend ainsi immédiatement la structure, les règles, l’architecture et les conventions du projet.",
      ),
      {
        tag: "p",
        children: [
          { text: "Le code de Sira est disponible sur GitHub : " },
          { text: "github.com/PenielDjss/sira", href: "https://github.com/PenielDjss/sira" },
          { text: "." },
        ],
      },
      h3("Ce que le hackathon m’a appris"),
      p(
        "Construire Sira en trois jours, en m’appuyant moi-même sur des agents IA, m’a confirmé une chose : un agent est d’autant plus utile que le projet qu’on lui confie est bien structuré et bien documenté. Sira m’a valu le certificat de réussite du hackathon, mais surtout une conviction : les meilleurs outils d’IA pour développeurs sont ceux qui s’intègrent dans le workflow existant, au lieu de demander de le changer. Pour la suite, j’imagine un système de plugins pour des stacks personnalisées, un assistant conversationnel pour construire son projet pas à pas, l’intégration d’autres agents (Claude, Cursor, Bob) et des templates proposés par la communauté.",
      ),
      h3("Et pour la suite ?"),
      p(
        "Cette expérience nourrit directement mes projets. Dans Ezima, l’IA sert à rendre un ERP utilisable sans formation : on écrit ce que l’on veut faire, l’assistant prépare l’action et demande confirmation avant de l’exécuter. C’est la même philosophie que dans mon propre travail de développeur : l’IA accélère, l’humain décide. Savoir trouver ce juste équilibre est, à mon sens, l’une des compétences les plus précieuses pour un développeur aujourd’hui.",
      ),
    ],
  },
]

export const getBlogPost = (slug: string) => blogPosts.find((p) => p.slug === slug)
