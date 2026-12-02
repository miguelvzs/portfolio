import { useId, useRef, useState, type HTMLAttributes, type KeyboardEvent } from "react"
import type { CaseMedia, MediaImage, MediaSvg } from "@/lib/media"
import { cn } from "@/lib/utils"

export type GalleryShot = {
  media: CaseMedia
  /** Rótulo curto da aba (o que a tela mostra). */
  tab: string
  alt: string
  caption: string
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

function ShotSvg({ media, alt }: { media: MediaSvg; alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      style={{ aspectRatio: `${media.width} / ${media.height}` }}
      className="w-full rounded-xl border border-border bg-background/60 p-4 text-foreground [&_svg]:h-full [&_svg]:w-full"
      // SVG do próprio repositório (src/assets), nunca conteúdo de terceiros.
      dangerouslySetInnerHTML={{ __html: media.markup }}
    />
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
      {media.kind === "svg" ? <ShotSvg media={media} alt={shot.alt} /> : <ShotImage media={media} alt={shot.alt} />}
      <figcaption className="mt-3 text-base leading-relaxed text-muted-foreground">{shot.caption}</figcaption>
    </figure>
  )
}

const NEXT_KEYS = ["ArrowRight", "ArrowDown"]
const PREV_KEYS = ["ArrowLeft", "ArrowUp"]

/**
 * Galeria acessível de telas de um caso (padrão WAI-ARIA de abas, com ativação automática).
 * - Telas de desktop, ou mistura de telas e diagramas: abas acima e uma tela por vez.
 * - 2 ou 3 telas de celular: lado a lado a partir de 640 px (sem abas); abaixo disso, abas.
 * As telas fora de vista não baixam nada (hidden + loading="lazy"); width/height reservam o espaço.
 */
export function CaseGallery({ shots, label }: { shots: GalleryShot[]; label: string }) {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()

  if (shots.length === 0) return null
  if (shots.length === 1) return <CaseShot shot={shots[0]} />

  const phones = shots.length <= 3 && shots.every((s) => s.media.kind === "image" && s.media.frame === "phone")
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

      <div className={cn(phones && "sm:grid sm:items-start sm:gap-6", phones && (shots.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"))}>
        {shots.map((shot, i) => {
          const active = selected === i
          return (
            <CaseShot
              key={shot.tab}
              shot={shot}
              id={panelId(i)}
              role="tabpanel"
              aria-labelledby={tabId(i)}
              tabIndex={phones ? undefined : 0}
              // Abas: só a tela escolhida existe para o leitor e para o navegador.
              // Celulares lado a lado: abaixo de 640 px, só a escolhida aparece.
              hidden={!phones && !active}
              className={cn(
                "outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring",
                active && "animate-in fade-in duration-200",
                phones && !active && "max-sm:hidden",
              )}
            />
          )
        })}
      </div>
    </div>
  )
}
