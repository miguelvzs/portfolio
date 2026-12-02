import { ArrowUp, ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { DiagramSvg } from "@/components/case-gallery"
import { Card } from "@/components/ui/card"
import type { ProductProject } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

function Thumb({ project }: { project: ProductProject }) {
  const { thumb } = project
  if (!thumb) return null
  if ("kind" in thumb) {
    return (
      <div className="overflow-hidden rounded-md border border-border">
        <DiagramSvg media={thumb} alt={project.thumbAlt ?? project.name} />
      </div>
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

  const links = (
    <div className="mt-auto flex flex-wrap items-center gap-x-6">
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-fit items-center gap-1 text-base text-muted-foreground transition-colors hover:text-brand"
        >
          {project.displayUrl ?? t.projects.openSite}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      ) : (
        <p className="min-h-11 pt-2.5 text-base text-muted-foreground">{t.projects.noLink}</p>
      )}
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
              <p className="text-base leading-relaxed text-foreground/85">{project.role}</p>
              <div className="mt-auto max-md:hidden">{links}</div>
            </div>
            <div className="flex flex-col gap-3">
              <dl className="space-y-3">
                {rows.map(([key, text]) => (
                  <div key={key}>
                    <dt className="font-mono text-[13px] tracking-widest text-brand uppercase">{t.cases.arcLabels[key]}</dt>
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
            <p className="text-base leading-relaxed text-foreground/85">{project.role}</p>
            {links}
          </>
        )}
      </Card>
    </Reveal>
  )
}
