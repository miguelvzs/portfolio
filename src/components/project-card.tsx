import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { Card } from "@/components/ui/card"
import type { ProductProject } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export function ProjectCard({ project, index }: { project: ProductProject; index: number }) {
  const { t } = useI18n()
  return (
    <Reveal delay={(index % 2) * 0.08} className="h-full">
      <Card
        className={cn(
          "h-full gap-3 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10 hover:ring-brand/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
          project.highlight ? "bg-linear-to-b from-brand/12 to-transparent ring-brand/50" : "ring-border",
        )}
      >
        <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>

        <p className="text-base leading-relaxed text-muted-foreground">{project.description}</p>
        <p className="text-base leading-relaxed text-foreground/85">{project.role}</p>

        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex min-h-11 w-fit items-center gap-1 text-base text-muted-foreground transition-colors hover:text-brand"
          >
            {project.displayUrl ?? t.projects.openSite}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        ) : (
          <p className="mt-auto min-h-11 pt-2.5 text-base text-muted-foreground">{t.projects.noLink}</p>
        )}
      </Card>
    </Reveal>
  )
}
