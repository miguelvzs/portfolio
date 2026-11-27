import { ArrowUpRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { PipelineDiagram } from "@/components/pipeline-diagram"
import { Card } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"
import moradaSaldo from "@/assets/morada-saldo.webp"
import vellSite from "@/assets/vell-site.webp"
import vellSiteMobile from "@/assets/vell-site-mobile.webp"

// Imagens reais dos produtos, com dados fictícios ou públicos (nunca de cliente).
// "wide": tela de desktop, que ocupa a largura do card; sem ele, tela de celular na coluna lateral.
// "mobile": captura da mesma página em 390 px, servida abaixo de 640 px para o texto continuar legível.
type CaseImage = {
  src: string
  width: number
  height: number
  wide?: boolean
  mobile?: { src: string; width: number; height: number }
}
const IMAGES: Record<string, CaseImage> = {
  morada: { src: moradaSaldo, width: 640, height: 858 },
  vell: {
    src: vellSite,
    width: 1600,
    height: 900,
    wide: true,
    mobile: { src: vellSiteMobile, width: 640, height: 1129 },
  },
}

function CaseFigure({ image, alt, caption, className }: { image: CaseImage; alt: string; caption: string; className?: string }) {
  return (
    <figure className={className}>
      <picture>
        {image.mobile && (
          <source
            media="(max-width: 639px)"
            srcSet={image.mobile.src}
            width={image.mobile.width}
            height={image.mobile.height}
          />
        )}
        <img
          src={image.src}
          alt={alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className={
            (image.wide ? "rounded-xl" : "rounded-2xl") +
            " w-full border border-border shadow-lg shadow-black/20" +
            (image.mobile ? " max-sm:max-w-80" : "")
          }
        />
      </picture>
      <figcaption className="mt-3 text-base leading-relaxed text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}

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
            const image = item.image ? IMAGES[item.slug] : undefined
            const sideImage = image && !image.wide ? image : undefined
            const wideImage = image?.wide ? image : undefined
            return (
              <Reveal key={item.slug}>
                <Card id={item.slug} className="scroll-mt-20 gap-6 p-6 ring-border md:p-8">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground md:text-2xl">{item.title}</h3>
                    <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">{item.intro}</p>
                  </div>

                  {item.flow && (
                    <div>
                      {item.flowLabel && (
                        <p className="mb-2 font-mono text-[13px] tracking-widest text-brand uppercase">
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
                  <dl className="grid gap-x-8 gap-y-2 md:grid-cols-[11rem_1fr] md:gap-y-5">
                    {story.map(([key, text], i) => (
                      <div key={key} className="contents">
                        <dt
                          className={
                            "font-mono text-[13px] tracking-widest text-brand uppercase md:mt-0 md:pt-1 " +
                            (i > 0 ? "mt-3" : "")
                          }
                        >
                          {t.cases.arcLabels[key]}
                        </dt>
                        <dd className="text-base leading-relaxed text-muted-foreground">{text}</dd>
                      </div>
                    ))}
                  </dl>
                  )}
                  {sideImage && item.image && (
                    <CaseFigure
                      image={sideImage}
                      alt={item.image.alt}
                      caption={item.image.caption}
                      className="max-w-80 lg:max-w-none"
                    />
                  )}
                  </div>

                  {wideImage && item.image && (
                    <CaseFigure image={wideImage} alt={item.image.alt} caption={item.image.caption} />
                  )}

                  {result && (
                    <div className="rounded-lg border border-brand/30 bg-brand/5 p-4">
                      <p className="mb-1 font-mono text-[13px] tracking-widest text-brand uppercase">
                        {t.cases.arcLabels.resultado}
                      </p>
                      <p className="text-base leading-relaxed text-foreground">{result[1]}</p>
                    </div>
                  )}

                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-fit items-center gap-1 text-base text-muted-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
                    >
                      {item.link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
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
