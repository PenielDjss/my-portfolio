// Projets affichés sur l'accueil, la page « Projets » et les pages de détail.
// Les points marqués « À confirmer » sont à valider par Péniel avant la mise en ligne.
import {
  siAxios,
  siExpo,
  siExpress,
  siFigma,
  siMockserviceworker,
  siMui,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siReactrouter,
  siSwagger,
  siSwr,
  siTypescript,
} from "simple-icons"

import type { CmsImage, RichBlock, Tech } from "@/content/types"

import kaleImage from "@/assets/images/works/kale.jpg"
import kaleAccueil from "@/assets/images/works/kale-accueil.jpg"
import kaleDecouvrir from "@/assets/images/works/kale-decouvrir.jpg"
import kaleTransactions from "@/assets/images/works/kale-transactions.jpg"
import kaleTransactionsClair from "@/assets/images/works/kale-transactions-clair.jpg"
import ezimaAssistantIa from "@/assets/images/works/ezima-assistant-ia.jpg"
import ezimaFactures from "@/assets/images/works/ezima-factures.jpg"
import ezimaIntegrations from "@/assets/images/works/ezima-integrations.jpg"
import ezimaImage from "@/assets/images/works/ezima.jpg"
import ezimaNouvelleFacture from "@/assets/images/works/ezima-nouvelle-facture.jpg"
import ezimaOrganigramme from "@/assets/images/works/ezima-organigramme.jpg"
import ezimaStock from "@/assets/images/works/ezima-stock.jpg"
import ezimaWhatsapp from "@/assets/images/works/ezima-whatsapp.jpg"
import kobinooImage from "@/assets/images/works/kobinoo.jpg"
// Image provisoire pour Rouge Gorge Tech (en attendant une capture de la plateforme).
import rgtImage from "@/assets/images/works/design-base-1.png"

export type Work = {
  slug: string
  title: string
  /** Phrase d'accroche sous le titre. */
  about: string
  /** Petit texte en haut à gauche de la carte (année, statut…). */
  timeline: string
  /** Étiquette en haut à droite de la carte et au-dessus du titre. */
  tools: string
  /** Rôle de Péniel sur le projet, affiché sous l'accroche. */
  role: string
  /** Lien vers le projet en ligne (bouton « Voir le projet »). */
  url?: string
  /** Technologies utilisées, affichées avec leur logo sur la page projet (section masquée si vide). */
  stack: Tech[]
  /** 3 chiffres ou faits clés affichés sous l'en-tête de la page projet. */
  stats: { value: string; label: string }[]
  /** Image de la carte (accueil, liste) et, par défaut, de l'en-tête de la page projet. */
  image1: CmsImage | null
  /** Image d'en-tête de la page projet, si elle doit différer de celle de la carte. */
  heroImage?: CmsImage
  image2: CmsImage | null
  /** Captures d'écran mobiles, affichées côte à côte après la première partie. */
  gallery?: CmsImage[]
  /** Visite guidée : captures desktop les unes sous les autres, chacune précédée de son texte. */
  /** `phone` : capture mobile, affichée plus étroite et centrée. */
  showcase?: { title: string; text: string; image: CmsImage; format?: "phone" }[]
  content1: RichBlock[]
  content2: RichBlock[]
}

const p = (text: string): RichBlock => ({ tag: "p", children: [{ text }] })
const h3 = (text: string): RichBlock => ({ tag: "h3", children: [{ text }] })

export const works: Work[] = [
  {
    slug: "ezima",
    title: "Ezima",
    about:
      "Un ERP pensé pour les PME africaines, qui supprime la difficulté d’apprentissage des ERP classiques grâce à l’intelligence artificielle : les actions de gestion, même complexes, se font directement depuis WhatsApp.",
    timeline: "2026 · MVP",
    tools: "ERP · IA · SaaS",
    role: "Fondateur et responsable technique",
    // À confirmer : la stack d'Ezima (la section « Stack technique » reste masquée tant qu'elle est vide).
    stack: [],
    stats: [
      { value: "10+ modules", label: "De la vente au parc IT, toute la gestion d’une PME" },
      { value: "Assistant IA", label: "En français, capable d’agir dans l’application" },
      { value: "WhatsApp", label: "Toute l’équipe peut utiliser l’ERP par message" },
    ],
    image1: { src: ezimaImage, alt: "Logo Ezima sur un fond abstrait violet et rose" },
    image2: null,
    content1: [
      h3("Le constat"),
      p(
        "La grande majorité des PME d’Afrique francophone utilisent déjà des outils numériques, mais très peu ont adopté de vrais outils de gestion. Au quotidien, tout passe par Excel, WhatsApp et des logiciels isolés qui ne se parlent pas. Les ERP internationaux sont chers et complexes, les solutions locales manquent souvent de modernité, et tous demandent un long apprentissage avant d’être vraiment utiles.",
      ),
      h3("L’idée"),
      p(
        "Les ERP classiques échouent souvent pour une raison simple : il faut des semaines de formation avant de savoir s’en servir. Ezima retourne le problème en intégrant l’IA au cœur du produit. Plutôt que d’apprendre où se trouve chaque menu, l’utilisateur dit ce qu’il veut faire et l’assistant s’en charge. Surtout, toute l’équipe (gérant, vendeurs, magasiniers, comptable) peut interagir avec Ezima directement depuis WhatsApp : enregistrer une vente, consulter un stock ou poser une question par simple message, sans formation préalable.",
      ),
      h3("Toute la gestion d’une PME au même endroit"),
      p(
        "Ezima est construit en modules qui partagent les mêmes données : ventes et facturation, stock multi-magasins, achats, finance et trésorerie, comptabilité, ressources humaines et paie, points de vente, gestion de projets, parc automobile, gestion du matériel et du parc informatique. Une vente fait baisser le stock, alimente la trésorerie et la comptabilité, sans double saisie.",
      ),
      h3("Pensé pour les réalités de la région"),
      p(
        "Montants en F CFA, factures conformes aux usages locaux, application accessible depuis un téléphone sans rien installer, et bientôt le paiement par Mobile Money : Ezima part des besoins concrets des PME béninoises. Les entreprises qui veulent garder la main sur leurs données peuvent aussi l’héberger sur leur propre infrastructure.",
      ),
    ],
    showcase: [
      {
        title: "Des factures claires, du brouillon au paiement",
        text: "La liste des factures montre d’un coup d’œil le client, le magasin, le total TTC, ce qui a déjà été payé et le statut de chaque document : provisoire, validée, annulée, payée en tout ou en partie. Des filtres par client, statut et période permettent de retrouver n’importe quelle facture en quelques secondes.",
        image: {
          src: ezimaFactures,
          alt: "Ezima, liste des factures avec client, magasin, total TTC, montant payé, statut et date",
        },
      },
      {
        title: "Un aperçu fidèle pendant la saisie",
        text: "À la création d’une facture, l’aperçu du document final se met à jour en direct à côté du formulaire : articles, prix de gros ou de détail, quantités, TVA et total TTC, avec le montant écrit en toutes lettres. La facture reste provisoire jusqu’à sa validation, qui lui attribue son numéro et fait sortir les articles du stock.",
        image: {
          src: ezimaNouvelleFacture,
          alt: "Ezima, création d’une facture avec le formulaire à gauche et l’aperçu du document à droite",
        },
      },
      {
        title: "Un stock tracé, mouvement par mouvement",
        text: "Chaque vente, annulation, ajustement ou approvisionnement laisse une trace : date, article, magasin, document d’origine, quantité, stock restant et auteur de l’opération. Le stock multi-magasins se gère avec ses transferts, ses inventaires, ses fournisseurs et ses commandes d’achat.",
        image: {
          src: ezimaStock,
          alt: "Ezima, historique des mouvements de stock par article, magasin et document",
        },
      },
      {
        title: "Les ressources humaines dans le même outil",
        text: "Le module RH centralise employés, départements, postes, contrats, absences, présences et paie. L’organigramme interactif affiche la structure de l’entreprise, ses responsables et ses effectifs, avec un zoom et un repli par département.",
        image: {
          src: ezimaOrganigramme,
          alt: "Ezima, organigramme interactif des départements avec leurs responsables",
        },
      },
      {
        title: "Un assistant IA qui agit, pas seulement qui répond",
        text: "On écrit simplement ce que l’on veut faire, par exemple « Ajoute M. Kofi comme nouveau client, il veut deux tisanes ». L’assistant prépare le client puis la facture correspondante, et demande une confirmation avant chaque création. Rien n’est enregistré sans l’accord de l’utilisateur, et chaque action renvoie vers la fiche créée.",
        image: {
          src: ezimaAssistantIa,
          alt: "Ezima, conversation avec l’assistant IA qui crée un client puis une facture après confirmation",
        },
      },
      {
        title: "Et la même chose, directement dans WhatsApp",
        text: "La même conversation fonctionne dans WhatsApp, sans ouvrir l’application. On demande quelle est la dernière facture et Ezima répond avec son numéro, son montant TTC, sa date, son magasin et son statut de paiement. On demande d’ajouter un client et Ezima prépare l’action, puis affiche des boutons « Confirmer » et « Annuler » directement dans la discussion. Un vendeur ou un magasinier peut ainsi utiliser l’ERP sans avoir jamais appris à s’en servir.",
        format: "phone",
        image: {
          src: ezimaWhatsapp,
          alt: "Ezima dans WhatsApp : question sur la dernière facture, puis création d’un client confirmée par un bouton",
        },
      },
      {
        title: "Relié aux outils de l’entreprise",
        text: "Ezima se connecte déjà à Gmail pour lire et envoyer ses e-mails sans quitter l’application. D’autres connexions arrivent : WhatsApp Business pour envoyer factures et relances, FedaPay et Stripe pour encaisser par Mobile Money ou carte, Google Drive, Google Sheets, Google Calendar, Outlook et Slack.",
        image: {
          src: ezimaIntegrations,
          alt: "Ezima, page des intégrations : Gmail connecté, WhatsApp Business, FedaPay, Stripe, Google Drive et d’autres à venir",
        },
      },
    ],
    content2: [
      h3("Mon rôle"),
      p(
        "Ezima est mon projet : je l’ai imaginé et j’en suis le fondateur et le responsable technique. J’ai conçu le produit, son interface et son architecture, et développé le MVP, qui couvre déjà les ventes, la facturation, le stock, les achats, la trésorerie, les ressources humaines, les intégrations et l’assistant IA.",
      ),
      h3("La suite"),
      p(
        "Les prochaines étapes : la mise en production de l’accès WhatsApp, aujourd’hui en phase de test, le paiement Mobile Money et la facture normalisée, et l’achèvement des autres modules (comptabilité, points de vente, gestion de projets, parc auto, matériel et parc IT). Ezima sera d’abord proposé aux PME du Bénin, avant de s’ouvrir à l’Afrique de l’Ouest francophone.",
      ),
    ],
  },
  {
    slug: "kobinoo",
    title: "Kobinoo",
    about:
      "Une application web de gestion financière pour suivre les recettes et les dépenses d’une activité, et savoir à tout moment où en est sa trésorerie.",
    timeline: "2026 · Bêta",
    tools: "React · TypeScript · MUI",
    role: "Concepteur de l’interface et développeur frontend",
    url: "https://test.kobinoo.com",
    stack: [
      { name: "React", icon: siReact, usage: "Toute l’interface, découpée en composants réutilisables." },
      { name: "TypeScript", icon: siTypescript, usage: "Typage des données financières et des réponses de l’API." },
      { name: "MUI", icon: siMui, usage: "Bibliothèque de composants pour une interface cohérente et accessible." },
      { name: "React Router", icon: siReactrouter, usage: "Navigation entre le tableau de bord et les modules." },
      { name: "Axios", icon: siAxios, usage: "Appels à l’API pour les recettes, dépenses, tiers et rapports." },
      { name: "SWR", icon: siSwr, usage: "Cache et mise à jour automatique des données affichées." },
      {
        name: "MSW",
        icon: siMockserviceworker,
        usage: "Simulation de l’API pour développer et tester le frontend sans attendre le backend.",
      },
    ],
    stats: [
      { value: "UI & Front", label: "De la maquette à l’interface en production" },
      { value: "Bêta", label: "Version de test en ligne" },
      { value: "F CFA", label: "Pensé pour les structures d’Afrique de l’Ouest" },
    ],
    image1: {
      src: kobinooImage,
      alt: "Tableau de bord Kobinoo : résultat du mois, dépenses, solde actuel, alertes et courbe recettes vs dépenses",
      position: "left top",
    },
    image2: null,
    content1: [
      h3("Le besoin"),
      p(
        "Dans beaucoup de petites structures, les comptes se tiennent encore dans un cahier, un tableur ou de mémoire. On sait ce qui rentre et ce qui sort au jour le jour, mais il est difficile de répondre à des questions simples : est-ce que ce mois-ci a été rentable ? Où part l’argent ? Quelles dépenses arrivent bientôt ? Kobinoo est né pour répondre à ces questions sans demander de compétences comptables.",
      ),
      h3("La solution"),
      p(
        "Kobinoo centralise toutes les recettes et dépenses d’une activité. Chaque opération est rattachée à un tiers (client, fournisseur, partenaire) et à une nature (prestation, achat, salaire…), ce qui permet ensuite de tout analyser. L’application gère aussi plusieurs membres dans une même organisation, avec des notifications et des alertes pour ne rien laisser passer.",
      ),
      h3("Un tableau de bord qui dit l’essentiel"),
      p(
        "Dès la connexion, l’utilisateur voit le résultat du mois (la différence entre recettes et dépenses) et son évolution par rapport au mois précédent, le total des dépenses, le solde actuel et le nombre d’opérations enregistrées. Une courbe compare recettes et dépenses jour après jour sur la période choisie, et une colonne d’alertes rappelle les échéances à venir : prestations, réunions, rendez-vous liés à une dépense ou une recette.",
      ),
    ],
    content2: [
      h3("Mon rôle : concevoir l’interface"),
      p(
        "J’ai conçu l’interface de Kobinoo : l’organisation des écrans, la navigation entre les modules (recettes et dépenses, tiers, natures, rapports, statistiques) et l’identité visuelle, avec une palette verte apaisante, des cartes aérées et des chiffres mis en avant. L’objectif était qu’un utilisateur sans formation comptable comprenne sa situation en quelques secondes.",
      ),
      h3("Mon rôle : développer le frontend"),
      p(
        "J’ai ensuite développé le frontend de l’application en React et TypeScript, avec MUI pour les composants : le tableau de bord et ses graphiques, les formulaires de saisie, les listes et filtres, les rapports et la gestion des membres. Les données passent par Axios et SWR, qui garde l’affichage à jour sans recharger la page, et MSW m’a permis de simuler l’API pour avancer sur l’interface sans dépendre du backend. J’ai veillé à ce que l’interface reste rapide et lisible, y compris avec beaucoup d’opérations, et à ce que les montants en F CFA soient toujours affichés clairement.",
      ),
      h3("Où en est le projet"),
      p("Kobinoo est aujourd’hui en version bêta, accessible en ligne sur test.kobinoo.com."),
    ],
  },
  {
    slug: "kale",
    title: "Kalè",
    about:
      "Une application de paiement mobile qui repense l’expérience utilisateur pour l’Afrique, en commençant par le Bénin : payer quelqu’un devient aussi simple que de choisir un contact.",
    timeline: "Bientôt disponible",
    tools: "React Native · Expo",
    role: "Co-porteur du projet avec Charbel THON",
    stack: [
      {
        name: "React Native",
        icon: siReact,
        usage: "Une seule base de code pour l’application Android et iOS.",
      },
      { name: "Expo", icon: siExpo, usage: "Développement, tests sur appareil et publication sur les stores." },
      {
        name: "TypeScript",
        icon: siTypescript,
        usage: "Fiabilité du code, essentielle pour une application de paiement.",
      },
      {
        name: "Bibliothèque UI maison",
        usage:
          "Composants conçus et développés par mes soins pour garder un contrôle total sur l’expérience et l’identité visuelle.",
      },
      { name: "Figma", icon: siFigma, usage: "Design des écrans, des parcours et du système visuel de l’application." },
    ],
    stats: [
      { value: "Par contact", label: "Paiement sans saisir de numéro de compte" },
      { value: "Clair & sombre", label: "Une interface pensée pour tous les usages" },
      { value: "Bénin", label: "Premier marché, avant le reste du continent" },
    ],
    image1: {
      src: kaleImage,
      alt: "Visuel de lancement Kalè : « Repensons les paiements en Afrique »",
      position: "left center",
    },
    image2: null,
    gallery: [
      { src: kaleAccueil, alt: "Kalè, écran d’accueil : solde actuel, boutons Envoyer et Recevoir, contacts favoris" },
      { src: kaleDecouvrir, alt: "Kalè, rubrique Découvrir : ouvrir un compte, épargner, carte et transferts" },
      { src: kaleTransactions, alt: "Kalè, écran Transactions : payer, envoyer, retirer, recharger" },
      { src: kaleTransactionsClair, alt: "Kalè en thème clair : dernières transactions et actions rapides" },
    ],
    content1: [
      h3("Le constat"),
      p(
        "Au Bénin comme dans une grande partie de l’Afrique, le Mobile Money a changé la façon dont on échange de l’argent. Mais l’expérience reste souvent laborieuse : codes USSD à retenir, numéros à saisir chiffre par chiffre, menus à plusieurs niveaux, erreurs de destinataire difficiles à rattraper. Le paiement par contact, devenu banal ailleurs, est encore presque absent du continent.",
      ),
      h3("L’idée"),
      p(
        "Kalè part d’une conviction simple : payer quelqu’un devrait être aussi facile que de l’appeler. L’utilisateur choisit un contact dans son répertoire ou scanne un code QR, saisit le montant, et c’est fait. Pas de numéro de compte à recopier, pas de menu à parcourir : les personnes avec qui l’on échange le plus sont toujours à portée de doigt.",
      ),
      h3("Une expérience repensée"),
      p(
        "Tout le projet mise sur l’UX. L’écran d’accueil va droit à l’essentiel : le solde, deux grands boutons « Envoyer » et « Recevoir », et les contacts favoris juste en dessous. Les actions du quotidien (payer, envoyer, retirer auprès d’un agent, recharger) sont présentées comme de grandes tuiles faciles à toucher, et l’historique affiche clairement qui a payé qui, comment et quand. L’application existe en thème sombre et en thème clair.",
      ),
    ],
    content2: [
      h3("Bien plus qu’un portefeuille"),
      p(
        "Au-delà des paiements, Kalè regroupe dans une rubrique « Découvrir » des services pensés pour aller plus loin : ouvrir un compte dans plus de 50 devises, épargner avec des objectifs, obtenir une carte et faire des transferts. Chaque utilisateur dispose aussi d’un identifiant Kalè unique, qui lui permet de recevoir de l’argent sans communiquer son numéro.",
      ),
      h3("Mon rôle"),
      p(
        "Je porte le projet Kalè avec mon associé Charbel THON. Ensemble, nous avons défini la vision du produit, les parcours utilisateurs et l’interface de l’application. J’ai conçu les écrans dans Figma, puis développé l’application en React Native avec Expo et TypeScript. Plutôt que d’utiliser une bibliothèque de composants existante, j’ai créé notre propre bibliothèque UI pour garder un contrôle total sur chaque détail de l’expérience, avec l’ambition de proposer une expérience de paiement à la hauteur des meilleures applications du monde, mais pensée pour les réalités africaines.",
      ),
      h3("La suite"),
      p(
        "Kalè sera bientôt disponible sur Google Play et l’App Store, avec un lancement au Bénin avant une ouverture progressive aux autres pays de la sous-région.",
      ),
    ],
  },
  {
    slug: "rouge-gorge-tech",
    title: "Rouge Gorge Tech",
    about:
      "Une plateforme complète pour vendre des équipements techniques, recevoir des demandes de devis et permettre aux clients de suivre leurs chantiers à distance.",
    timeline: "Freelance · 2026",
    tools: "Node.js, React, React Native",
    // À confirmer : rôle exact et état d'avancement de la plateforme.
    role: "Développeur full stack freelance",
    stack: [
      { name: "Node.js", icon: siNodedotjs, usage: "Serveur de l’API commune au site, à l’app et au back-office." },
      { name: "Express", icon: siExpress, usage: "Routes REST de l’API et middlewares." },
      { name: "TypeScript", icon: siTypescript, usage: "Typage de bout en bout, du backend aux interfaces." },
      { name: "Prisma", icon: siPrisma, usage: "Accès à la base de données et migrations." },
      { name: "PostgreSQL", icon: siPostgresql, usage: "Base de données : catalogue, commandes, devis, chantiers." },
      { name: "React", icon: siReact, usage: "Site web public, espace client et back-office." },
      { name: "React Native", icon: siReact, usage: "Application mobile Android et iOS pour les clients." },
      { name: "Expo", icon: siExpo, usage: "Compilation et publication de l’application sur les stores." },
      { name: "Swagger", icon: siSwagger, usage: "Documentation et versionnage de l’API." },
    ],
    stats: [
      { value: "3", label: "Interfaces : site web, application mobile et back-office" },
      { value: "1", label: "API commune qui porte toute la logique métier" },
      { value: "Mobile Money", label: "Paiement en ligne des commandes et acomptes" },
    ],
    image1: {
      src: rgtImage,
      alt: "Bâtiment moderne recouvert de végétation",
    },
    image2: null,
    content1: [
      h3("Le contexte"),
      p(
        "Rouge Gorge Tech (RGT) intervient au Bénin sur une dizaine de métiers techniques : énergie solaire, électricité, froid et climatisation, sécurité et contrôle d’accès, automatisme, domotique et bâtiment intelligent. Jusqu’ici, son offre n’était visible que par le bouche-à-oreille et un catalogue PDF, et les demandes, devis, photos et documents de chantier étaient dispersés entre WhatsApp, les appels et des fichiers internes.",
      ),
      h3("Les problèmes à résoudre"),
      p(
        "Les clients appelaient sans cesse pour savoir où en était leur chantier. Les photos et documents se perdaient dans les téléphones, les devis étaient ressaisis à la main, les relances d’acompte et les rappels de maintenance n’étaient pas automatisés. Et la diaspora, qui fait construire au pays, n’avait aucune preuve visuelle de l’avancement des travaux.",
      ),
      h3("La solution"),
      p(
        "Une plateforme construite autour d’une API unique, qui alimente trois interfaces : un site web qui sert à la fois de vitrine, de boutique et d’espace client ; une application mobile Android et iOS pour les clients ; et un back-office pour l’équipe RGT, utilisable au bureau comme sur le terrain. Une règle de prix, de stock ou de paiement modifiée une fois s’applique partout.",
      ),
    ],
    content2: [
      h3("Un suivi de chantier étape par étape"),
      p(
        "Chaque dossier client suit l’un des trois parcours prévus : chantier complet, installation technique ou simple achat de produit. À chaque étape, le client voit le statut, la progression, les dates prévues et réelles, les photos et vidéos datées, les documents (devis, plans, factures, garanties) et son budget : prévu, payé, reste à payer. Il peut accepter un devis ou un avenant en un clic, payer un acompte en Mobile Money et signaler un problème, même depuis l’étranger.",
      ),
      h3("Mon rôle"),
      p(
        "Mission freelance de bout en bout : recueil des besoins et rédaction du cahier des charges, conception de l’architecture, puis développement de la plateforme brique par brique (API, site web, application mobile et back-office), chaque brique étant livrée, testée et validée par RGT avant de passer à la suivante.",
      ),
    ],
  },
]

export const getWork = (slug: string) => works.find((w) => w.slug === slug)
