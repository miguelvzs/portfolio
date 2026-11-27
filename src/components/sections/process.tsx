import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { MethodExplorer } from "@/components/method-explorer"
import { useI18n } from "@/lib/i18n"

export function Process() {
  const { t } = useI18n()

  return (
    <section id="process" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} id="process-heading" />
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2">
          {t.process.items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={(i % 2) * 0.08} className="h-full rounded-xl border border-border bg-card/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">{item.desc}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <MethodExplorer />
        </Reveal>

        <Reveal>
          <a
            href={t.process.methodLink.href}
            className="mt-8 inline-flex min-h-11 items-center gap-1 text-base text-brand underline-offset-4 hover:underline"
          >
            {t.process.methodLink.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
