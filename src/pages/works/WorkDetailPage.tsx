import { useParams } from "react-router-dom"
import { ArrowUpRightIcon } from "@phosphor-icons/react"

import { ButtonLink } from "@/components/site/ButtonLink"
import { StatsCard, WorkCard } from "@/components/site/cards"
import { RichText } from "@/components/site/RichText"
import { Section } from "@/components/site/Section"
import { SectionHeader } from "@/components/site/SectionHeader"
import { Tag } from "@/components/site/Tag"
import { ZoomableImage } from "@/components/site/ZoomableImage"
import { useImageLightbox } from "@/hooks/useImageLightbox"
import { TechStack } from "@/components/site/TechStack"
import { workDetailPage } from "@/content/pages"
import { getWork, works } from "@/content/works"
import Page404 from "@/pages/errors/Page404"
import { cn } from "@/lib/utils"
import { usePageMeta } from "@/hooks/usePageMeta"

/** Page de détail d'un projet (/works/:slug). */
export default function WorkDetailPage() {
  const { slug = "" } = useParams()
  const work = getWork(slug)
  usePageMeta(work ? { title: `${work.title} — ${work.tools}`, description: work.about } : null)
  // Captures agrandissables (pas l'image d'en-tête) : galerie, visite guidée et image de contenu
  const { open: zoom, lightbox } = useImageLightbox(
    work
      ? [
          ...(work.gallery ?? []),
          ...(work.image2 ? [work.image2] : []),
          ...(work.showcase ?? []).map((item) => item.image),
        ]
      : [],
  )
  if (!work) return <Page404 />

  const hero = work.heroImage ?? work.image1
  const others = works.filter((w) => w.slug !== work.slug).slice(0, workDetailPage.next.count)

  return (
    <>
      <section className="flex flex-col items-center gap-13 pt-35 tablet:pt-50">
        <div className="flex w-full flex-col items-start gap-6 px-5 tablet:px-10">
          <Tag>{work.tools}</Tag>
          <h1>{work.title}</h1>
          <p className="text-body-l-secondary max-w-[520px]">{work.about}</p>
          <p className="text-body-m">
            <span className="text-text-secondary">Mon rôle : </span>
            {work.role}
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#content-1">{workDetailPage.ctaLabel}</ButtonLink>
            {work.url && (
              <a
                href={work.url}
                target="_blank"
                rel="noreferrer"
                className="text-body-l inline-flex items-center gap-2 rounded-[10px] border-2 border-dashed-ui px-6 py-3 transition-colors hover:bg-ui-2"
              >
                {workDetailPage.visitLabel}
                <ArrowUpRightIcon size={16} />
              </a>
            )}
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-10">
          <div className="grid w-full grid-cols-1 border-y-2 border-dashed-ui px-5 tablet:grid-cols-3 tablet:px-10">
            {work.stats.map((stat, i) => (
              <StatsCard
                key={stat.label}
                variant="secondary"
                {...stat}
                className={cn("border-dashed-ui", i < 2 && "max-tablet:border-b-2 tablet:border-r-2")}
              />
            ))}
          </div>
          {hero && (
            <div className="w-full px-5 tablet:px-10">
              <div className="h-[400px] overflow-hidden rounded-[10px] tablet:h-[600px]">
                <img
                  src={hero.src}
                  alt={hero.alt}
                  style={{ objectPosition: hero.position }}
                  className="size-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="content-1" className="flex flex-col items-center gap-13 px-5 pt-13 tablet:px-10">
        <RichText blocks={work.content1} className="max-w-[800px]" />
        {work.gallery && (
          <div className="grid w-full max-w-[1120px] grid-cols-2 gap-1.5 rounded-[10px] bg-ui-2 p-1.5 desktop:grid-cols-4">
            {work.gallery.map((shot) => (
              <div key={shot.alt} className="flex justify-center rounded-[4px] bg-ui-1 p-4 tablet:p-6">
                <ZoomableImage
                  onZoom={() => zoom(shot.src)}
                  wrapperClassName="w-full max-w-[240px] rounded-[24px]"
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="w-full rounded-[24px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]"
                />
              </div>
            ))}
          </div>
        )}
        {work.image2 && (
          <div className="h-[400px] w-full max-w-[800px] overflow-hidden rounded-[10px] tablet:h-[600px]">
            <ZoomableImage
              onZoom={() => work.image2 && zoom(work.image2.src)}
              wrapperClassName="size-full"
              src={work.image2.src}
              alt={work.image2.alt}
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
        )}
      </section>

      {work.showcase && (
        <section className="flex flex-col items-center gap-13 px-5 pt-13 tablet:px-10">
          {work.showcase.map((item) => (
            <div key={item.title} className="flex w-full flex-col items-center gap-6">
              <div className="flex w-full max-w-[800px] flex-col gap-4">
                <h3>{item.title}</h3>
                <p className="text-body-l-secondary leading-[1.5em]">{item.text}</p>
              </div>
              {/* Même cadre que les autres images du site : fond gris, marge de 6 px, coins arrondis */}
              <figure className="w-full max-w-[1120px] rounded-[10px] bg-ui-2 p-1.5">
                {item.format === "phone" ? (
                  // Capture mobile : centrée sur un fond blanc, comme les écrans de Kalè
                  <div className="flex justify-center rounded-[4px] bg-ui-1 p-6 tablet:p-10">
                    <ZoomableImage
                      onZoom={() => zoom(item.image.src)}
                      wrapperClassName="w-full max-w-[320px] rounded-[24px]"
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy"
                      className="w-full rounded-[24px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)]"
                    />
                  </div>
                ) : (
                  <ZoomableImage
                    onZoom={() => zoom(item.image.src)}
                    wrapperClassName="w-full rounded-[4px]"
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="lazy"
                    className="w-full rounded-[4px]"
                  />
                )}
              </figure>
            </div>
          ))}
        </section>
      )}

      {work.stack.length > 0 && (
        <section className="flex flex-col items-center px-5 pt-13 tablet:px-10">
          <TechStack title={workDetailPage.stackTitle} items={work.stack} />
        </section>
      )}

      <section className="flex flex-col items-center px-5 pt-13 pb-10 tablet:px-10 tablet:pb-25">
        <RichText blocks={work.content2} className="max-w-[800px]" />
      </section>

      <Section>
        <div className="flex w-full max-w-[1120px] flex-col items-start gap-6 tablet:flex-row tablet:items-end">
          <SectionHeader
            tag={workDetailPage.next.tag}
            title={workDetailPage.next.title}
            align="start"
            className="flex-1"
          />
          <ButtonLink href={workDetailPage.next.cta.href}>{workDetailPage.next.cta.label}</ButtonLink>
        </div>
        <div className="grid w-full max-w-[1120px] grid-cols-1 gap-1.5 rounded-[10px] bg-ui-2 p-1.5 desktop:grid-cols-2">
          {others.map((w) => (
            <WorkCard key={w.slug} work={w} />
          ))}
        </div>
      </Section>
      {lightbox}
    </>
  )
}
