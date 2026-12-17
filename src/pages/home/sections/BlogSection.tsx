import { ButtonLink } from "@/components/site/ButtonLink"
import { BlogCardLarge, BlogCardSmall } from "@/components/site/cards"
import { Section } from "@/components/site/Section"
import { SectionHeader } from "@/components/site/SectionHeader"
import { blogPosts } from "@/content/blog"
import { blogSection } from "@/content/home"

export function BlogSection() {
  const [first, ...rest] = blogPosts.slice(0, blogSection.count)
  // Pas encore d’article : la section est masquée sur l’accueil.
  if (!first) return null

  return (
    <Section>
      <div className="flex w-full max-w-[1120px] flex-col items-start gap-6 tablet:flex-row tablet:items-end">
        <SectionHeader tag={blogSection.tag} title={blogSection.title} align="start" className="flex-1" />
        <ButtonLink href={blogSection.cta.href}>{blogSection.cta.label}</ButtonLink>
      </div>

      <div className="flex w-full max-w-[1120px] flex-col gap-1.5 rounded-[10px] bg-ui-2 p-1.5 desktop:flex-row">
        {first && <BlogCardLarge post={first} className="desktop:flex-1" />}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 gap-1.5 tablet:grid-cols-2 desktop:flex-1">
            {rest.map((post) => (
              <BlogCardSmall key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>
    </Section>
  )
}
