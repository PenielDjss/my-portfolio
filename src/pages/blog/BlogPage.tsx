import { NotePencilIcon } from "@phosphor-icons/react"

import { ButtonLink } from "@/components/site/ButtonLink"
import { BlogCardLarge } from "@/components/site/cards"
import { LoadMoreButton } from "@/components/site/LoadMore"
import { useLoadMore } from "@/hooks/useLoadMore"
import { SectionHeader } from "@/components/site/SectionHeader"
import { blogPosts } from "@/content/blog"
import { blogPage } from "@/content/pages"
import { usePageMeta } from "@/hooks/usePageMeta"

/** Page « Blog » (/blog) : tous les articles, 4 par 4, ou un message « à venir » s'il n'y en a pas encore. */
export default function BlogPage() {
  usePageMeta({
    title: "Blog",
    description:
      "Réflexions, retours d’expérience et coulisses du travail de développeur de Péniel Djossou : IA, ERP, UX du paiement mobile en Afrique, frontend.",
  })
  const { visible, hasMore, loadMore } = useLoadMore(blogPosts, blogPage.pageSize)

  return (
    <section className="flex flex-col items-center gap-13 px-5 pt-35 pb-10 tablet:px-10 tablet:pt-50 tablet:pb-25">
      <SectionHeader as="h1" title={blogPage.title} description={blogPage.description} className="max-w-[1120px]" />

      {blogPosts.length === 0 ? (
        <div className="w-full max-w-[1120px] rounded-[10px] bg-ui-2 p-1.5">
          <div className="flex flex-col items-center gap-6 rounded-[4px] bg-ui-1 px-6 py-16 text-center">
            <NotePencilIcon size={36} weight="fill" />
            <h2 className="text-h4">{blogPage.empty.title}</h2>
            <p className="text-body-l-secondary max-w-[520px]">{blogPage.empty.description}</p>
            <ButtonLink href={blogPage.empty.cta.href}>{blogPage.empty.cta.label}</ButtonLink>
          </div>
        </div>
      ) : (
        <div className="grid w-full max-w-[1120px] grid-cols-1 gap-1.5 rounded-[10px] bg-ui-2 p-1.5 tablet:grid-cols-2">
          {visible.map((post, i, list) => (
            <BlogCardLarge
              key={post.slug}
              post={post}
              // Nombre impair : le dernier article prend toute la largeur
              className={list.length % 2 === 1 && i === list.length - 1 ? "tablet:col-span-2" : undefined}
            />
          ))}
        </div>
      )}

      {hasMore && <LoadMoreButton label={blogPage.loadMoreLabel} onClick={loadMore} />}
    </section>
  )
}
