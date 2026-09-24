/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from "react"
import { createBrowserRouter } from "react-router-dom"
import type { RouteObject } from "react-router-dom"

import PageLoader from "@/components/loading/PageLoader"
import App from "@/App"
import { paths } from "./paths"

// Layouts
const MainLayout = lazy(() => import("@/layouts/main-layouts"))

// Pages
const HomePage = lazy(() => import("@/pages/home/HomePage"))
const Page404 = lazy(() => import("@/pages/errors/Page404"))

function RouterFallback() {
  return <PageLoader />
}

const routes: RouteObject[] = [
  {
    element: <App />,
    children: [
      {
        element: (
          <Suspense fallback={<RouterFallback />}>
            <MainLayout />
          </Suspense>
        ),
        children: [
          // Routes principales
          {
            path: paths.root,
            element: (
              <Suspense fallback={<RouterFallback />}>
                <HomePage />
              </Suspense>
            ),
          },
        ],
      },
      {
        path: "*",
        element: (
          <Suspense fallback={<RouterFallback />}>
            <Page404 />
          </Suspense>
        ),
      },
    ],
  },
]

const router = createBrowserRouter(routes)

export default router
