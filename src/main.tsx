import React from "react"
import ReactDOM from "react-dom/client"
import { RouterProvider } from "react-router-dom"

import "./index.css"
import router from "./routes/router"

async function bootstrap() {
  // L'activation conditionnelle de msw (dev) viendra ici.
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  )
}

bootstrap()
