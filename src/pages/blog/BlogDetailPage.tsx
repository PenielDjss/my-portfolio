import { useParams } from "react-router-dom"

import { ButtonLink } from "@/components/site/ButtonLink"
import { BlogCardLarge } from "@/components/site/cards"
import { RichText } from "@/components/site/RichText"
import { Section } from "@/components/site/Section"
import { SectionHeader } from "@/components/site/SectionHeader"
import { ZoomableImage } from "@/components/site/ZoomableImage"
import { useImageLightbox } from "@/hooks/useImageLightbox"
import { blogPosts, getBlogPost } from "@/content/blog"
import { blogDetailPage } from "@/content/pages"
import Page404 from "@/pages/errors/Page404"
import { usePageMeta } from "@/hooks/usePageMeta"

/** Page de détail d'un article (/blog/:slug). */
export default function BlogDetailPage() {
  const { slug = "" } = useParams()
  const post = getBlogPost(slug)
  usePageMeta(post ? { title: post.title, description: post.about } : null)
  // Images de l'article agrandissables (pas la couverture) : illustration et certificat
  const { open: zoom, lightbox } = useImageLightbox(
    post ? [post.image2, post.image3].filter((image): image is NonNullable<typeof image> => Boolean(image)) : [],
  )
  if (!post) return <Page404 />

  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, blogDetailPage.next.count)

  return (
    <>
      <section className="flex flex-col items-center gap-13 px-5 pt-35 tablet:px-10 tablet:pt-50">
        <div className="flex w-full max-w-[800px] flex-col items-start gap-6">
          <div className="text-body-m flex w-full justify-between gap-2.5 text-text-secondary">
            <span>{post.tag}</span>
            <span>{post.readTime}</span>
          </div>
          <h1>{post.title}</h1>
          <p className="text-body-l-secondary max-w-[320px]">{post.about}</p>
          <ButtonLink href="#content-1">{blogDetailPage.ctaLabel}</ButtonLink>
        </div>
        {post.image1 && (
          <div className="h-[400px] w-full max-w-[800px] overflow-hidden rounded-[10px] tablet:h-[600px]">
            <img src={post.image1.src} alt={post.image1.alt} className="size-full object-cover" />
          </div>
        )}
      </section>

      <section id="content-1" className="flex flex-col items-center gap-13 px-5 pt-13 tablet:px-10">
        <RichText blocks={post.content1} className="max-w-[800px]" />
        {post.image2 && (
          <div className="h-[400px] w-full max-w-[800px] overflow-hidden rounded-[10px] tablet:h-[600px]">
            <ZoomableImage
              onZoom={() => post.image2 && zoom(post.image2.src)}
              wrapperClassName="size-full"
              src={post.image2.src}
              alt={post.image2.alt}
              loading="lazy"
              className={
                post.image2.fit === "contain" ? "size-full bg-ui-2 object-contain p-6" : "size-full object-cover"
              }
            />
          </div>
        )}
      </section>

      <section className="flex flex-col items-center gap-13 px-5 pt-13 pb-10 tablet:px-10 tablet:pb-25">
        <RichText blocks={post.content2} className="max-w-[800px]" />
        {post.image3 && (
          <div className="h-[500px] w-full max-w-[800px] overflow-hidden rounded-[10px] tablet:h-[700px]">
            <ZoomableImage
              onZoom={() => post.image3 && zoom(post.image3.src)}
              wrapperClassName="size-full"
              src={post.image3.src}
              alt={post.image3.alt}
              loading="lazy"
              className={
                post.image3.fit === "contain" ? "size-full bg-ui-2 object-contain p-6" : "size-full object-cover"
              }
            />
          </div>
        )}
      </section>

      {others.length > 0 && (
        <Section>
          <div className="flex w-full max-w-[1120px] flex-col items-start gap-6 tablet:flex-row tablet:items-end">
            <SectionHeader
              tag={blogDetailPage.next.tag}
              title={blogDetailPage.next.title}
              align="start"
              className="flex-1"
            />
            <ButtonLink href={blogDetailPage.next.cta.href}>{blogDetailPage.next.cta.label}</ButtonLink>
          </div>
          <div className="grid w-full max-w-[1120px] grid-cols-1 gap-1.5 rounded-[10px] bg-ui-2 p-1.5 tablet:grid-cols-2">
            {others.map((p) => (
              <BlogCardLarge key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      )}
      {lightbox}
    </>
  )
}
