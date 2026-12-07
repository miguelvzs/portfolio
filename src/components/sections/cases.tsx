import { ArrowUpRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { PipelineDiagram } from "@/components/pipeline-diagram"
import { Card } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"
import { CaseGallery, CaseShot } from "@/components/case-gallery"
import { LinkedText } from "@/components/linked-text"
import { CASE_GALLERIES, CASE_IMAGES } from "@/lib/media"

export function Cases() {
  const { t } = useI18n()

  return (
    <section id="cases" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionHeading eyebrow={t.cases.eyebrow} title={t.cases.title} id="cases-heading" size="lg" />
          <p className="-mt-6 mb-10 max-w-2xl text-base text-muted-foreground md:-mt-8">{t.cases.subtitle}</p>
        </Reveal>

        <div className="space-y-8">
          {t.cases.items.map((item) => {
            const result = item.arc.find(([key]) => key === "resultado")
            const story = item.arc.filter(([key]) => key !== "resultado")
            const galleryMedia = item.gallery ? CASE_GALLERIES[item.slug] : undefined
            const gallery =
              item.gallery && galleryMedia
                ? item.gallery.shots.slice(0, galleryMedia.length).map((shot, i) => ({ ...shot, media: galleryMedia[i] }))
                : undefined
            const image = !gallery && item.image ? CASE_IMAGES[item.slug] : undefined
            const sideImage = image && image.frame === "phone" ? image : undefined
            const wideImage = image && image.frame === "wide" ? image : undefined
            return (
              <Reveal key={item.slug}>
                <Card id={item.slug} className="scroll-mt-20 gap-6 p-6 ring-border md:p-8">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground md:text-2xl">{item.title}</h3>
                    <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
                      <LinkedText text={item.intro} />
                    </p>
                  </div>

                  {/* A prova visual vem logo depois do título: no celular, a primeira tela aparece ao abrir o caso. */}
                  {gallery && item.gallery && <CaseGallery shots={gallery} label={item.gallery.label} />}

                  {item.flow && (
                    <div>
                      {item.flowLabel && (
                        <p className="mb-2 font-mono text-base font-medium text-brand first-letter:uppercase">
                          {item.flowLabel}
                        </p>
                      )}
                      <PipelineDiagram
                        steps={item.flow}
                        label={t.aria.flow.replace("{name}", item.title)}
                        mineLabel={t.aria.mine}
                        stepOfLabel={t.cases.stepOf}
                        defaultIndex={item.flowStart}
                      />
                      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-base text-muted-foreground">
                        {item.flow.some((s) => s.mine) && (
                          <span className="inline-flex items-center gap-2">
                            <span aria-hidden="true" className="inline-block h-3 w-3 rounded-sm bg-brand" />
                            {t.aria.mine}
                          </span>
                        )}
                        {item.flow.some((s) => s.note) && <span>{t.cases.flowHint}</span>}
                      </p>
                    </div>
                  )}

                  {item.body && (
                    <p className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-[17px]">{item.body}</p>
                  )}

                  <div className={sideImage ? "grid gap-8 lg:grid-cols-[1fr_15rem] lg:items-start" : undefined}>
                  {story.length > 0 && (
                  <dl className="grid gap-x-8 gap-y-2 md:grid-cols-[13rem_1fr] md:gap-y-5">
                    {story.map(([key, text], i) => (
                      <div key={key} className="contents">
                        <dt
                          className={
                            "font-mono text-base font-medium text-brand md:mt-0 " +
                            (i > 0 ? "mt-3" : "")
                          }
                        >
                          {t.cases.arcLabels[key]}
                        </dt>
                        <dd className="text-base leading-relaxed text-muted-foreground">
                          <LinkedText text={text} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                  )}
                  {sideImage && item.image && (
                    <CaseShot
                      shot={{ media: sideImage, alt: item.image.alt, caption: item.image.caption }}
                      className="mx-0 max-w-80 lg:max-w-none"
                    />
                  )}
                  </div>

                  {wideImage && item.image && (
                    <CaseShot shot={{ media: wideImage, alt: item.image.alt, caption: item.image.caption }} />
                  )}

                  {result && (
                    <div className="rounded-lg border border-brand/30 bg-brand/5 p-4">
                      <p className="mb-1 font-mono text-base font-medium text-brand">
                        {t.cases.arcLabels.resultado}
                      </p>
                      <p className="text-base leading-relaxed text-foreground">{result[1]}</p>
                    </div>
                  )}

                  {item.links && item.links.length > 0 && (
                    <div className="flex flex-wrap gap-x-6">
                      {item.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 w-fit items-center gap-1 text-base text-muted-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
                        >
                          {link.label}
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
