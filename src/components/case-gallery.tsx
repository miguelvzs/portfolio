import { useId, useRef, useState, useSyncExternalStore, type HTMLAttributes, type KeyboardEvent } from "react"
import type { CaseMedia, MediaImage, MediaSvg } from "@/lib/media"
import { cn } from "@/lib/utils"

export type GalleryShot = {
  media: CaseMedia
  /** Rótulo curto da aba (o que a tela mostra). */
  tab: string
  alt: string
  caption: string
  /** Rótulos numerados de um diagrama sem texto. */
  legends?: string[]
}

function ShotImage({ media, alt }: { media: MediaImage; alt: string }) {
  return (
    <picture>
      {media.mobile && (
        <source
          media="(max-width: 639px)"
          srcSet={media.mobile.src}
          width={media.mobile.width}
          height={media.mobile.height}
        />
      )}
      <img
        src={media.src}
        alt={alt}
        width={media.width}
        height={media.height}
        loading="lazy"
        decoding="async"
        className={cn(
          "h-auto w-full border border-border shadow-lg shadow-black/20",
          media.frame === "wide" ? "rounded-xl" : "rounded-2xl",
          media.mobile && "max-sm:max-w-80",
        )}
      />
    </picture>
  )
}

// Arte SVG do próprio repositório (src/assets/diagramas), nunca conteúdo de terceiros.
function SvgBox({ media, className }: { media: Omit<MediaSvg, "kind" | "mobile">; className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ aspectRatio: `${media.width} / ${media.height}` }}
      className={cn("w-full [&_svg]:h-full [&_svg]:w-full", className)}
      dangerouslySetInnerHTML={{ __html: media.markup }}
    />
  )
}

/**
 * Diagrama sem texto na arte. Com legends, os rótulos numerados ficam em HTML (traduzidos), alinhados aos
 * cartões: em colunas abaixo da arte a partir de 640 px; ao lado da versão empilhada abaixo disso.
 * Sem legends, a arte vira uma imagem com nome acessível (alt).
 */
export function DiagramSvg({ media, alt, legends }: { media: MediaSvg; alt: string; legends?: string[] }) {
  const stacked = media.mobile
  if (!legends?.length) {
    return (
      <div role="img" aria-label={alt}>
        <SvgBox media={media} className={cn(stacked && "max-sm:hidden")} />
        {stacked && <SvgBox media={stacked} className="mx-auto max-w-56 sm:hidden" />}
      </div>
    )
  }
  const number = (i: number) => String(i + 1).padStart(2, "0")
  return (
    <div>
      <SvgBox media={media} className={cn(stacked && "max-sm:hidden")} />
      <ol
        className={cn("mt-3 gap-x-4", stacked ? "max-sm:hidden sm:grid" : "grid")}
        style={{ gridTemplateColumns: `repeat(${legends.length}, minmax(0, 1fr))` }}
      >
        {legends.map((text, i) => (
          <li key={text} className="text-base leading-snug text-foreground">
            <span className="block font-mono text-base text-brand">{number(i)}</span>
            {text}
          </li>
        ))}
      </ol>
      {stacked && (
        <div className="flex items-stretch gap-4 sm:hidden">
          <SvgBox media={stacked} className="w-2/5 max-w-40 shrink-0" />
          <ol className="flex flex-col justify-around">
            {legends.map((text, i) => (
              <li key={text} className="text-base leading-snug text-foreground">
                <span className="font-mono text-brand">{number(i)}</span> {text}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}

/** Uma tela com legenda. Também usada sozinha, quando o caso tem uma imagem só. */
export function CaseShot({
  shot,
  className,
  ...rest
}: { shot: Omit<GalleryShot, "tab">; className?: string } & HTMLAttributes<HTMLElement>) {
  const { media } = shot
  return (
    <figure className={cn(media.kind === "image" && media.frame === "phone" && "mx-auto w-full max-w-80", className)} {...rest}>
      {media.kind === "svg" ? (
        <DiagramSvg media={media} alt={shot.alt} legends={shot.legends} />
      ) : (
        <ShotImage media={media} alt={shot.alt} />
      )}
      {shot.caption && <figcaption className="mt-3 text-base leading-relaxed text-muted-foreground">{shot.caption}</figcaption>}
    </figure>
  )
}

// Mesmo ponto de quebra do Tailwind (sm = 640 px) das classes da grade de celulares.
const WIDE = "(min-width: 640px)"
const subscribeWide = (onChange: () => void) => {
  const mq = window.matchMedia(WIDE)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}
const isWide = () => window.matchMedia(WIDE).matches

const NEXT_KEYS = ["ArrowRight", "ArrowDown"]
const PREV_KEYS = ["ArrowLeft", "ArrowUp"]

/**
 * Galeria acessível de telas de um caso (padrão WAI-ARIA de abas, com ativação automática).
 * - Telas de desktop, ou mistura de telas e diagramas: abas acima e uma tela por vez.
 * - 2 ou 3 telas de celular: lado a lado a partir de 640 px, como figuras comuns (sem abas na árvore de
 *   acessibilidade); abaixo disso, abas, e o painel da tela escolhida recebe o foco depois da aba.
 * As telas fora de vista não baixam nada (hidden + loading="lazy"); width/height reservam o espaço.
 * Os mesmos <img> servem aos dois modos: trocar de largura não baixa nada de novo.
 */
export function CaseGallery({ shots, label }: { shots: GalleryShot[]; label: string }) {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()
  const wide = useSyncExternalStore(subscribeWide, isWide, () => true)

  if (shots.length === 0) return null
  if (shots.length === 1) return <CaseShot shot={shots[0]} />

  const phones = shots.length <= 3 && shots.every((s) => s.media.kind === "image" && s.media.frame === "phone")
  // Grade de celulares lado a lado (a partir de 640 px): sem abas, cada tela é uma figura.
  const grid = phones && wide
  const tabId = (i: number) => `${uid}-tab-${i}`
  const panelId = (i: number) => `${uid}-panel-${i}`

  const select = (i: number) => {
    setSelected(i)
    tabs.current[i]?.focus()
  }
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1
    if (NEXT_KEYS.includes(e.key)) next = (i + 1) % shots.length
    else if (PREV_KEYS.includes(e.key)) next = (i - 1 + shots.length) % shots.length
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = shots.length - 1
    if (next < 0) return
    e.preventDefault()
    select(next)
  }

  return (
    <div data-gallery>
      {!grid && (
      <div
        role="tablist"
        aria-label={label}
        className={cn("mb-4 flex flex-wrap gap-x-1 gap-y-1 border-b border-border", phones && "sm:hidden")}
      >
        {shots.map((shot, i) => {
          const active = selected === i
          const thumb = shot.media.kind === "image" ? shot.media.thumb : undefined
          return (
            <button
              key={shot.tab}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={tabId(i)}
              aria-selected={active}
              aria-controls={panelId(i)}
              tabIndex={active ? 0 : -1}
              onClick={() => setSelected(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "-mb-px inline-flex min-h-11 cursor-pointer items-center gap-2 border-b-2 px-3 text-left text-base transition-colors duration-150 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring",
                active
                  ? "border-brand text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {thumb && (
                <img
                  src={thumb.src}
                  alt=""
                  width={thumb.width}
                  height={thumb.height}
                  loading="lazy"
                  decoding="async"
                  className="h-7 w-auto rounded-sm border border-border"
                />
              )}
              {shot.tab}
            </button>
          )
        })}
      </div>
      )}

      <div className={cn(phones && "sm:grid sm:items-start sm:gap-6", phones && (shots.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"))}>
        {shots.map((shot, i) => {
          const active = selected === i
          return (
            <CaseShot
              key={shot.tab}
              shot={shot}
              {...(grid
                ? {}
                : {
                    id: panelId(i),
                    role: "tabpanel",
                    "aria-labelledby": tabId(i),
                    tabIndex: active ? 0 : undefined,
                    // Modo abas: só a tela escolhida existe para o leitor e para o navegador.
                    hidden: !active,
                  })}
              className={cn(
                "outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring",
                active && !grid && "animate-in fade-in duration-200",
              )}
            />
          )
        })}
      </div>
    </div>
  )
}
