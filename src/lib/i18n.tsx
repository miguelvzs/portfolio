import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type { Locale, Messages, NavId } from "@/lib/i18n-types"
import { FIRST_FOLD_MESSAGES, type FirstFoldMessages } from "@/lib/messages/first-fold"
import { navItems, profile } from "@/lib/first-fold-content"
import type { LocalizedContent } from "@/lib/content"
import { SEO, homeJsonLd, homeMetaEntries, homePath, jsonForScript, localeFromPath } from "@/lib/seo"

const STORAGE_KEY = "locale"

type FirstFoldContent = {
  profile: typeof profile & { role: string }
  nav: { id: NavId; href: string; label: string }[]
}

type FirstFoldContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: FirstFoldMessages
  content: FirstFoldContent
}

type FullContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Messages
  content: LocalizedContent
}

const LocaleContext = createContext<FirstFoldContextValue | null>(null)

let fullRegistry: {
  messages: Record<Locale, Messages>
  buildContent: (t: Messages) => LocalizedContent
  cache: Partial<Record<Locale, LocalizedContent>>
} | null = null

export function registerFullI18n(
  messages: Record<Locale, Messages>,
  buildContent: (t: Messages) => LocalizedContent
) {
  fullRegistry = { messages, buildContent, cache: {} }
}

function isLocale(value: string | null): value is Locale {
  return value === "pt" || value === "en" || value === "es"
}

// A URL manda: /en/ e /es/ abrem nesses idiomas, para visitante e buscador verem o idioma do endereço.
// Na raiz (/), vale a última escolha salva; sem ela, português. Mesma regra do script inline do index.html.
function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "pt"
  const fromUrl = localeFromPath(window.location.pathname)
  if (fromUrl) return fromUrl
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isLocale(stored)) return stored
  } catch {
    // localStorage can throw in private mode
  }
  return "pt"
}

// Troca de idioma sem recarregar: o <head> passa a descrever a home do novo idioma.
function applyDocumentMeta(locale: Locale) {
  const e = homeMetaEntries(locale)
  const head = document.head
  document.documentElement.lang = SEO[locale].htmlLang
  document.title = e.title
  head.querySelector('link[rel="canonical"]')?.setAttribute("href", e.canonical)
  for (const [name, content] of e.named) head.querySelector(`meta[name="${name}"]`)?.setAttribute("content", content)
  for (const [property, content] of e.property) head.querySelector(`meta[property="${property}"]`)?.setAttribute("content", content)

  const alternates = head.querySelectorAll('meta[property="og:locale:alternate"]')
  e.alternates.forEach((value, i) => alternates[i]?.setAttribute("content", value))

  const script = head.querySelector('script[type="application/ld+json"]')
  if (!script?.textContent) return
  try {
    const graph = (JSON.parse(script.textContent) as { "@graph"?: { "@type"?: string; image?: string }[] })["@graph"]
    const image = graph?.find((node) => node["@type"] === "Person")?.image
    script.textContent = jsonForScript(homeJsonLd(locale, image))
  } catch {
    // keep existing JSON-LD if parsing fails
  }
}

// Mantém o endereço em /, /en/ ou /es/ conforme o idioma, preservando busca e âncora (#notes etc.).
function syncUrl(locale: Locale) {
  const target = homePath(locale)
  const { pathname, search, hash } = window.location
  if (pathname === target) return
  window.history.replaceState(window.history.state, "", target + search + hash)
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)
  const t = FIRST_FOLD_MESSAGES[locale]

  const content = useMemo<FirstFoldContent>(
    () => ({
      profile: { ...profile, role: t.profile.role },
      nav: navItems.map((item) => ({ ...item, label: t.nav[item.id] })),
    }),
    [t]
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // ignore quota / privacy errors
    }
    syncUrl(locale)
    applyDocumentMeta(locale)
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
  }, [])

  const value = useMemo(
    () => ({ locale, setLocale, t, content }),
    [locale, setLocale, t, content]
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useFirstFoldI18n(): FirstFoldContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error("useFirstFoldI18n must be used within LocaleProvider")
  return ctx
}

export function useI18n(): FullContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error("useI18n must be used within LocaleProvider")
  if (!fullRegistry) throw new Error("useI18n called before below-fold messages loaded")
  const t = fullRegistry.messages[ctx.locale]
  const content = (fullRegistry.cache[ctx.locale] ??= fullRegistry.buildContent(t))
  return { locale: ctx.locale, setLocale: ctx.setLocale, t, content }
}
