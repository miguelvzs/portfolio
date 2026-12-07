import { ArrowUp, ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { DiagramSvg } from "@/components/case-gallery"
import { LinkedText } from "@/components/linked-text"
import { Card } from "@/components/ui/card"
import type { ProductProject } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

function Thumb({ project }: { project: ProductProject }) {
  const { thumb } = project
  if (!thumb) return null
  if ("kind" in thumb) {
    const diagram = (
      <div className="overflow-hidden rounded-md border border-border">
        <DiagramSvg media={thumb} alt={project.thumbAlt ?? project.name} />
      </div>
    )
    if (!project.thumbCaption) return diagram
    return (
      <figure>
        {diagram}
        <figcaption className="mt-2 text-base leading-relaxed text-muted-foreground">{project.thumbCaption}</figcaption>
      </figure>
    )
  }
  // Imagem de divulgação (1200×630): inteira, na proporção dela, sem corte de logo nem de texto.
  // Quando ela mostra o endereço do site, a imagem inteira leva até ele.
  if (thumb.aspect === "native") {
    const image = (
      <img
        src={thumb.src}
        alt={project.thumbAlt ?? ""}
        width={thumb.width}
        height={thumb.height}
        loading="lazy"
        decoding="async"
        style={{ aspectRatio: `${thumb.width} / ${thumb.height}` }}
        className="h-auto w-full rounded-md border border-border object-contain"
      />
    )
    if (!project.thumbLink) return image
    return (
      <a
        href={project.thumbLink.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.thumbLink.label}
        className="block rounded-md outline-offset-2 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
      >
        {image}
      </a>
    )
  }
  return (
    <img
      src={thumb.src}
      alt={project.thumbAlt ?? ""}
      width={thumb.width}
      height={thumb.height}
      loading="lazy"
      decoding="async"
      style={thumb.position ? { objectPosition: thumb.position } : undefined}
      className="aspect-[16/10] h-auto w-full rounded-md border border-border object-cover object-top"
    />
  )
}

/**
 * Card de projeto. Com did (o que fiz), vira card estruturado (problema, o que fiz, decisão, resultado):
 * ocupa a linha inteira, com miniatura, nome e links de um lado e o texto do outro.
 */
export function ProjectCard({ project, index }: { project: ProductProject; index: number }) {
  const { t } = useI18n()
  const structured = Boolean(project.did)
  const rows = (
    [
      ["problema", project.problem],
      ["fiz", project.did],
      ["decisao", project.decision],
      ["resultado", project.result],
    ] as const
  ).filter((row): row is [(typeof row)[0], string] => Boolean(row[1]))

  const external = project.links ?? (project.href ? [{ href: project.href, label: project.displayUrl ?? t.projects.openSite }] : [])
  const links = (
    <div className="mt-auto flex flex-wrap items-center gap-x-6">
      {external.length === 0 && <p className="min-h-11 pt-2.5 text-base text-muted-foreground">{t.projects.noLink}</p>}
      {external.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-fit items-center gap-1 text-base text-muted-foreground transition-colors hover:text-brand"
        >
          {link.label}
          <span className="sr-only"> · {project.name}</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      ))}
      {project.caseHref && (
        <a
          href={project.caseHref}
          className="inline-flex min-h-11 w-fit items-center gap-1 text-base text-muted-foreground transition-colors hover:text-brand"
        >
          {t.projects.seeCase}
          <span className="sr-only"> · {project.name}</span>
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      )}
    </div>
  )

  return (
    <Reveal delay={(index % 2) * 0.08} className={cn("h-full", structured && "sm:col-span-full")}>
      <Card
        className={cn(
          "h-full gap-3 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10 hover:ring-brand/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
          project.highlight ? "bg-linear-to-b from-brand/12 to-transparent ring-brand/50" : "ring-border",
          structured && "md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-x-8 md:p-6",
        )}
      >
        {structured ? (
          <>
            <div className="flex flex-col gap-3">
              <Thumb project={project} />
              <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
              <p className="text-base leading-relaxed text-foreground/85">
                <LinkedText text={project.role} />
              </p>
              <div className="mt-auto max-md:hidden">{links}</div>
            </div>
            <div className="flex flex-col gap-3">
              <dl className="space-y-3">
                {rows.map(([key, text]) => (
                  <div key={key}>
                    <dt className="font-mono text-base font-medium text-brand">{t.cases.arcLabels[key]}</dt>
                    <dd className="mt-1 text-base leading-relaxed text-muted-foreground">{text}</dd>
                  </div>
                ))}
              </dl>
              <div className="md:hidden">{links}</div>
            </div>
          </>
        ) : (
          <>
            <Thumb project={project} />
            <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
            {project.description && <p className="text-base leading-relaxed text-muted-foreground">{project.description}</p>}
            <p className="text-base leading-relaxed text-foreground/85">
              <LinkedText text={project.role} />
            </p>
            {links}
          </>
        )}
      </Card>
    </Reveal>
  )
}
