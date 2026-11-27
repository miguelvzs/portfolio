import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react"
import { ArrowRight } from "lucide-react"
import type { FlowStep } from "@/lib/copy-types"
import { cn } from "@/lib/utils"

type Props = {
  steps: (string | FlowStep)[]
  label?: string
  mineLabel?: string
  /** "Etapa {n} de {total}": só usado quando as etapas têm nota. */
  stepOfLabel?: string
  /** Etapa aberta de início, quando as etapas têm nota. */
  defaultIndex?: number
}

// Mesmo ponto de quebra do Tailwind (sm = 640 px) que decide qual das duas notas aparece.
const WIDE = "(min-width: 640px)"
const subscribeWide = (onChange: () => void) => {
  const mq = window.matchMedia(WIDE)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}
const isWide = () => window.matchMedia(WIDE).matches

const NEXT_KEYS = ["ArrowRight", "ArrowDown"]
const PREV_KEYS = ["ArrowLeft", "ArrowUp"]

// Sem notas: o fluxo estático de sempre. Com notas: cada etapa vira um botão que mostra
// uma explicação curta (no celular, logo abaixo da etapa escolhida; a partir de 640 px, abaixo do fluxo).
export function PipelineDiagram({ steps, label, mineLabel, stepOfLabel, defaultIndex = 0 }: Props) {
  const items = steps.map((s) => (typeof s === "string" ? { label: s } : s))
  const interactive = items.some((s) => s.note)
  const [selected, setSelected] = useState(Math.min(defaultIndex, items.length - 1))
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()
  const noteId = `${uid}-note`
  const noteIdMobile = `${uid}-note-m`
  // aria-controls aponta para a nota que está de fato na tela nesta largura.
  const wide = useSyncExternalStore(subscribeWide, isWide, () => true)
  const visibleNoteId = wide ? noteId : noteIdMobile

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1
    if (NEXT_KEYS.includes(e.key)) next = (i + 1) % items.length
    else if (PREV_KEYS.includes(e.key)) next = (i - 1 + items.length) % items.length
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = items.length - 1
    if (next < 0) return
    e.preventDefault()
    setSelected(next)
    buttons.current[next]?.focus()
  }

  const caption = (i: number) =>
    (stepOfLabel ?? "{n}/{total}").replace("{n}", String(i + 1)).replace("{total}", String(items.length)) +
    (items[i].mine && mineLabel ? ` · ${mineLabel}` : "")

  const note = (i: number, id: string, className: string) => (
    <div
      id={id}
      aria-live="polite"
      className={cn("rounded-lg border border-brand/30 bg-brand/5 px-4 py-3", className)}
    >
      <div key={i} className="animate-in fade-in duration-200">
        <p className="font-mono text-base text-brand">{caption(i)}</p>
        <p className="mt-1 text-base leading-relaxed text-foreground">
          <span className="sr-only">{items[i].label}: </span>
          {items[i].note}
        </p>
      </div>
    </div>
  )

  return (
    <div>
      <ol
        aria-label={label}
        className="flex flex-col gap-0 rounded-lg border border-border bg-background/60 p-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2"
      >
        {items.map((step, i) => {
          const chip = cn(
            "inline-block rounded-md px-2.5 py-1.5 font-mono text-base leading-snug",
            step.mine ? "bg-brand text-brand-foreground" : "bg-secondary text-foreground",
          )
          const srMine = step.mine && mineLabel && <span className="sr-only"> ({mineLabel})</span>
          return (
            <li key={step.label} className="flow-step flex flex-col" style={{ ["--i" as string]: i }}>
              <div className="flex items-center gap-2">
                {interactive ? (
                  <button
                    type="button"
                    ref={(el) => {
                      buttons.current[i] = el
                    }}
                    aria-pressed={selected === i}
                    aria-controls={visibleNoteId}
                    onClick={() => setSelected(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className={cn(
                      chip,
                      "min-h-11 cursor-pointer text-left outline-offset-2 transition-[box-shadow,filter] duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-ring sm:min-h-0",
                      selected === i && "shadow-[0_0_0_2px_var(--color-background),0_0_0_4px_var(--color-brand)]",
                    )}
                  >
                    {step.label}
                    {srMine}
                  </button>
                ) : (
                  <span className={chip}>
                    {step.label}
                    {srMine}
                  </span>
                )}
                {i < items.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="my-1 size-3.5 shrink-0 rotate-90 text-brand sm:my-0 sm:rotate-0"
                  />
                )}
              </div>
              {interactive && selected === i && note(i, noteIdMobile, "mt-2 mb-3 sm:hidden")}
            </li>
          )
        })}
      </ol>
      {interactive && note(selected, noteId, "mt-3 hidden sm:block")}
    </div>
  )
}
