import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { Card } from "@/components/ui/card"
import { PipelineDiagram } from "@/components/pipeline-diagram"
import { CaseShot } from "@/components/case-gallery"
import type { AiProject } from "@/lib/content"
import { useI18n } from "@/lib/i18n"

export function AiProjectCard({ project, index }: { project: AiProject; index: number }) {
  const { t } = useI18n()
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <Card className="h-full gap-3 p-5 ring-border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10 hover:ring-brand/50">
        <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
        <p className="text-base leading-relaxed text-muted-foreground">{project.description}</p>

        {/* Com diagrama e legendas, a arte substitui o fluxo em texto; sem ele, fica o fluxo de sempre. */}
        {project.diagram ? (
          <CaseShot
            shot={{
              media: project.diagram.media,
              alt: project.diagram.alt,
              caption: project.diagram.caption ?? "",
              legends: project.diagram.legends,
            }}
          />
        ) : (
          <PipelineDiagram steps={project.diagramSteps} label={project.diagramAlt} />
        )}

        {(project.problem || project.decision) && (
          <dl className="grid gap-x-8 gap-y-2 md:grid-cols-[13rem_1fr] md:gap-y-4">
            {(
              [
                ["problema", project.problem],
                ["decisao", project.decision],
              ] as const
            )
              .filter((row): row is [(typeof row)[0], string] => Boolean(row[1]))
              .map(([key, text], i) => (
                <div key={key} className="contents">
                  <dt
                    className={
                      "font-mono text-base font-medium text-brand md:mt-0 " + (i > 0 ? "mt-3" : "")
                    }
                  >
                    {t.cases.arcLabels[key]}
                  </dt>
                  <dd className="text-base leading-relaxed text-muted-foreground">{text}</dd>
                </div>
              ))}
          </dl>
        )}

        <ul className="space-y-1">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2 text-base text-foreground">
              <span aria-hidden="true" className="text-brand">
                ·
              </span>
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-x-6">
          {project.links.map((link) => {
            const internal = link.href.startsWith("#")
            return (
              <a
                key={link.href}
                href={link.href}
                {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex min-h-11 items-center gap-1 text-base text-muted-foreground transition-colors hover:text-brand"
              >
                {link.label}
                <span className="sr-only"> · {project.name}</span>
                {internal ? (
                  <ArrowDown className="size-4" aria-hidden="true" />
                ) : (
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                )}
              </a>
            )
          })}
        </div>
      </Card>
    </Reveal>
  )
}
