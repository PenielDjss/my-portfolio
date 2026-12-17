/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from "react"
import type { ReactNode } from "react"
import { createBrowserRouter } from "react-router-dom"
import type { RouteObject } from "react-router-dom"

import PageLoader from "@/components/loading/PageLoader"
import App from "@/App"
import { paths } from "./paths"

// Layouts
const MainLayout = lazy(() => import("@/layouts/main-layouts"))

// Pages
const HomePage = lazy(() => import("@/pages/home/HomePage"))
const WorksPage = lazy(() => import("@/pages/works/WorksPage"))
const WorkDetailPage = lazy(() => import("@/pages/works/WorkDetailPage"))
const BlogPage = lazy(() => import("@/pages/blog/BlogPage"))
const BlogDetailPage = lazy(() => import("@/pages/blog/BlogDetailPage"))
const ContactPage = lazy(() => import("@/pages/contact/ContactPage"))
const LegalPage = lazy(() => import("@/pages/legals/LegalPage"))
const Page404 = lazy(() => import("@/pages/errors/Page404"))

function RouterFallback() {
  return <PageLoader />
}

const page = (element: ReactNode) => <Suspense fallback={<RouterFallback />}>{element}</Suspense>

const routes: RouteObject[] = [
  {
    element: <App />,
    children: [
      {
        element: page(<MainLayout />),
        children: [
          // Routes principales
          { path: paths.root, element: page(<HomePage />) },
          { path: paths.works, element: page(<WorksPage />) },
          { path: paths.workDetail, element: page(<WorkDetailPage />) },
          { path: paths.blog, element: page(<BlogPage />) },
          { path: paths.blogDetail, element: page(<BlogDetailPage />) },
          { path: paths.contact, element: page(<ContactPage />) },
          { path: paths.legal, element: page(<LegalPage />) },
          // 404 dans le gabarit du site (navigation + pied de page)
          { path: "*", element: page(<Page404 />) },
        ],
      },
    ],
  },
]

const router = createBrowserRouter(routes)

export default router
