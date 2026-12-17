import type { ReactNode } from "react"
import { BriefcaseIcon, HomeIcon, MailIcon, NewspaperIcon } from "lucide-react"

import { paths } from "./paths"

export interface SubMenuItem {
  name: string
  pathName: string // identifiant unique de l'item (sert de key React)
  selectionPrefix?: string // préfixe d'URL pour matcher les sous-pages (ex: /employes/123)
  path?: string // toujours un paths.*
  active?: boolean
  icon?: ReactNode
  items?: SubMenuItem[] // sous-menu imbriqué
  new?: boolean
  hasNew?: boolean
}

export interface MenuItem {
  id: string
  subHeader: string // titre de la section
  icon: ReactNode
  items: SubMenuItem[]
}

const sitemap: MenuItem[] = [
  {
    id: "homepage",
    subHeader: "Accueil",
    icon: <HomeIcon />,
    items: [
      {
        name: "Accueil",
        path: paths.root,
        pathName: "home",
        icon: <HomeIcon />,
        active: true,
      },
      { name: "Projets", path: paths.works, pathName: "works", selectionPrefix: "/works", icon: <BriefcaseIcon /> },
      { name: "Blog", path: paths.blog, pathName: "blog", selectionPrefix: "/blog", icon: <NewspaperIcon /> },
      { name: "Contact", path: paths.contact, pathName: "contact", icon: <MailIcon /> },
    ],
  },
]

export default sitemap
