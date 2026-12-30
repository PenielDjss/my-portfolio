import { ButtonLink } from "@/components/site/ButtonLink"
import { SectionHeader } from "@/components/site/SectionHeader"
import { notFoundPage } from "@/content/pages"
import { usePageMeta } from "@/hooks/usePageMeta"

/** Page 404 (« page introuvable »), affichée dans le gabarit du site. */
export default function Page404() {
  usePageMeta({ title: "Page introuvable", noindex: true })

  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center gap-6 px-5 pt-35 pb-10 tablet:px-10 tablet:pt-50 tablet:pb-25">
      <SectionHeader as="h1" tag={notFoundPage.tag} title={notFoundPage.title} description={notFoundPage.description} />
      <ButtonLink href={notFoundPage.cta.href}>{notFoundPage.cta.label}</ButtonLink>
    </section>
  )
}
