import { Fragment } from "react"

export type InlineLink = { label: string; href: string }

const INLINE_LINKS: readonly InlineLink[] = [{ label: "Julio Akamine", href: "https://julioakamine.com.br" }]

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

/** Transforma menções configuradas em links externos dentro de texto corrido, nos três idiomas. */
export function LinkedText({ text, links = INLINE_LINKS }: { text: string; links?: readonly InlineLink[] }) {
  const present = links.filter(({ label }) => text.includes(label))
  if (present.length === 0) return text

  const pattern = new RegExp(`(${present.map(({ label }) => escapeRegExp(label)).join("|")})`)
  const parts = text.split(pattern)
  return (
    <>
      {parts.map((part, i) => {
        const match = present.find(({ label }) => label === part)
        if (!match) return <Fragment key={i}>{part}</Fragment>
        return (
          <a
            key={i}
            href={match.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xs text-foreground underline decoration-brand/50 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {match.label}
          </a>
        )
      })}
    </>
  )
}
