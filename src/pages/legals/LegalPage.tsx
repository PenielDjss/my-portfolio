import { useParams } from "react-router-dom"

import { RichText } from "@/components/site/RichText"
import { Tag } from "@/components/site/Tag"
import { getLegalPage } from "@/content/legals"
import Page404 from "@/pages/errors/Page404"
import { usePageMeta } from "@/hooks/usePageMeta"

/** Pages légales (/legals/:slug) : politique de confidentialité, mentions légales. */
export default function LegalPage() {
  const { slug = "" } = useParams()
  const page = getLegalPage(slug)
  // Encore le texte anglais du modèle : exclues des résultats de recherche
  usePageMeta(page ? { title: page.title, noindex: true } : null)
  if (!page) return <Page404 />

  return (
    <section className="flex flex-col items-center gap-13 px-5 pt-35 pb-10 tablet:px-10 tablet:pt-50 tablet:pb-25">
      <div className="flex flex-col items-center gap-6 text-center">
        <Tag>{page.lastUpdated}</Tag>
        <h1 className="max-w-[620px]">{page.title}</h1>
      </div>
      <div className="w-full max-w-[800px] rounded-[10px] border-[6px] border-ui-2 bg-ui-1 p-6">
        <RichText blocks={page.content} />
      </div>
    </section>
  )
}
