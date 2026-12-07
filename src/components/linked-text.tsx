import { Fragment } from "react"

const INLINE_LINKS: readonly { label: string; href: string }[] = [
  { label: "Julio Akamine", href: "https://julioakamine.com.br" },
]

/** Transforma menções configuradas em links externos dentro de texto corrido, nos três idiomas. */
export function LinkedText({ text }: { text: string }) {
  const match = INLINE_LINKS.find(({ label }) => text.includes(label))
  if (!match) return text

  const parts = text.split(match.label)
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && (
            <a
              href={match.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xs text-foreground underline decoration-brand/50 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {match.label}
            </a>
          )}
        </Fragment>
      ))}
    </>
  )
}
