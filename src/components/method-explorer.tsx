import { useId, useRef, useState, type KeyboardEvent } from "react"
import { ArrowRight } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import type { SkillId } from "@/lib/copy-types"
import { cn } from "@/lib/utils"

// Explorador do Método Miguel: abas no padrão WAI-ARIA (setas, Home e End, ativação automática).
// O conteúdo vem da tabela da skill metodo-miguel e das seções "Resultado e bloqueios" das satélites.
export function MethodExplorer() {
  const { t } = useI18n()
  const ex = t.process.explorer
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()
  const scenario = ex.scenarios[active]

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = ex.scenarios.length
    let next = -1
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % n
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + n) % n
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = n - 1
    if (next < 0) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="mt-14" data-explorer>
      <h3 id={`${uid}-title`} className="text-xl font-semibold text-foreground md:text-2xl">
        {ex.title}
      </h3>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">{ex.intro}</p>

      <div
        role="tablist"
        aria-label={ex.tabsLabel}
        className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {ex.scenarios.map((s, i) => {
          const selected = i === active
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={cn(
                "min-h-11 cursor-pointer rounded-lg border px-4 py-3 text-left text-base leading-snug font-medium transition-colors duration-150",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                selected
                  ? "border-brand bg-brand/10 text-foreground shadow-[inset_0_-2px_0_var(--color-brand)]"
                  : "border-border bg-card/40 text-muted-foreground hover:border-brand/50 hover:text-foreground",
              )}
            >
              {s.tab}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${scenario.id}`}
        tabIndex={0}
        className="mt-3 rounded-xl border border-border bg-card/40 p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:p-8"
      >
        <div key={scenario.id} className="animate-in fade-in duration-200">
          <h4 className="text-base font-semibold text-foreground">{ex.sequence}</h4>
          <ol className="mt-4 flex flex-col gap-4 md:flex-row md:gap-0">
            {scenario.skills.map((skill, i) => {
              const last = i === scenario.skills.length - 1
              return (
                <li key={skill} className="relative flex gap-3 md:flex-1 md:flex-col md:gap-2 md:pr-6">
                  {!last && (
                    <span
                      aria-hidden="true"
                      className="absolute top-8 bottom-[-1rem] left-3.5 w-px bg-brand/40 md:top-3.5 md:right-0 md:bottom-auto md:left-9 md:h-px md:w-auto"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="relative flex size-7 shrink-0 items-center justify-center rounded-full border border-brand/60 bg-background font-mono text-base text-brand"
                  >
                    {i + 1}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-mono text-base text-foreground">{skill}</span>
                    <span className="text-base leading-snug text-muted-foreground">
                      {ex.skills[skill as SkillId]}
                    </span>
                  </span>
                </li>
              )
            })}
          </ol>

          <dl className="mt-8 grid gap-6 border-t border-border pt-6 md:grid-cols-3 md:gap-8">
            <div>
              <dt className="text-base font-semibold text-foreground">{ex.proof}</dt>
              <dd className="mt-1 text-base leading-relaxed text-muted-foreground">{scenario.proof}</dd>
            </div>
            <div>
              <dt className="text-base font-semibold text-foreground">{ex.blocks}</dt>
              <dd className="mt-1 text-base leading-relaxed text-muted-foreground">{scenario.blocks}</dd>
            </div>
            <div>
              <dt className="text-base font-semibold text-foreground">{ex.where}</dt>
              <dd className="mt-1">
                <ul className="space-y-3">
                  {scenario.where.map((w) => (
                    <li key={w.href + w.text} className="text-base leading-relaxed text-muted-foreground">
                      <p>{w.text}</p>
                      <a
                        href={w.href}
                        className="flex min-h-11 w-fit items-center gap-1 text-brand underline-offset-4 hover:underline"
                      >
                        {w.label}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
