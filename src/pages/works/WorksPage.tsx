import { WorkCard } from "@/components/site/cards"
import { LoadMoreButton } from "@/components/site/LoadMore"
import { useLoadMore } from "@/hooks/useLoadMore"
import { SectionHeader } from "@/components/site/SectionHeader"
import { worksPage } from "@/content/pages"
import { works } from "@/content/works"
import { usePageMeta } from "@/hooks/usePageMeta"

/** Page « Projets » (/works) : tous les projets du CMS, 3 par 3. */
export default function WorksPage() {
  usePageMeta({
    title: "Projets",
    description:
      "Les projets de Péniel Djossou, développeur Full Stack : Ezima (ERP avec IA), Kobinoo (gestion financière), Kalè (paiement mobile) et la plateforme Rouge Gorge Tech.",
  })
  const { visible, hasMore, loadMore } = useLoadMore(works, worksPage.pageSize)

  return (
    <section className="flex flex-col items-center gap-13 px-5 pt-35 pb-10 tablet:px-10 tablet:pt-50 tablet:pb-25">
      <SectionHeader as="h1" title={worksPage.title} description={worksPage.description} className="max-w-[1120px]" />

      <div className="grid w-full max-w-[1120px] grid-cols-1 gap-1.5 rounded-[10px] bg-ui-2 p-1.5 tablet:grid-cols-2">
        {visible.map((work, i, list) => (
          <WorkCard
            key={work.slug}
            work={work}
            // Nombre impair : la dernière carte prend toute la largeur
            className={list.length % 2 === 1 && i === list.length - 1 ? "tablet:col-span-2" : undefined}
          />
        ))}
      </div>

      {hasMore && <LoadMoreButton label={worksPage.loadMoreLabel} onClick={loadMore} />}
    </section>
  )
}
