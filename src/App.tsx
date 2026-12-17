import { Outlet } from "react-router-dom"

import { ThemeProvider } from "@/components/theme-provider"

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="portfolio-theme">
      <main>
        <Outlet />
      </main>
    </ThemeProvider>
  )
}
