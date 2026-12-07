// Fonte única do que aparece para buscadores e redes nas três homes (/, /en/, /es/).
// Usada no build (vite.config.ts gera o <head> de cada idioma), no navegador (troca de idioma sem
// recarregar) e nos artigos (scripts/artigos/build.mjs). Sem imports: roda no Vite, no Node e no app.

export const SITE = "https://miguelvaz.io"

export type SeoLocale = "pt" | "en" | "es"
export const SEO_LOCALES: readonly SeoLocale[] = ["pt", "en", "es"]

export const homePath = (locale: SeoLocale) => (locale === "pt" ? "/" : `/${locale}/`)
export const homeUrl = (locale: SeoLocale) => SITE + homePath(locale)

/** Idioma pedido pela URL da home: /en e /en/ → en, /es e /es/ → es, qualquer outra → null (raiz). */
export function localeFromPath(pathname: string): SeoLocale | null {
  const m = /^\/(en|es)(\/|\/index\.html)?$/.exec(pathname)
  return m ? (m[1] as SeoLocale) : null
}

export const PERSON_ID = `${SITE}/#person`
export const WEBSITE_ID = `${SITE}/#website`
export const VELL_URL = "https://velldigital.com.br"
export const VELL_ID = `${VELL_URL}/#organization`

export const SAME_AS = ["https://github.com/miguelvzs", "https://linkedin.com/in/miguelvzs"]

type SeoMeta = {
  htmlLang: string
  ogLocale: string
  title: string
  description: string
  ogDescription: string
  twitterDescription: string
  siteName: string
  jobTitle: string
  knowsAboutAi: string
  /** Frase da imagem de compartilhamento (scripts/generate-og-image.mjs). */
  ogLine: string
  ogImage: string
  ogImageAlt: string
}

export const SEO: Record<SeoLocale, SeoMeta> = {
  pt: {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    title: "Miguel Vaz · Desenvolvedor Full Stack · AI Engineering",
    description:
      "Miguel Vaz, desenvolvedor full stack: Google Cloud, PostgreSQL e TypeScript, com IA aplicada a sistemas que vão para produção. Casos, projetos e contato.",
    ogDescription:
      "Desenvolvedor full stack. Levo sistemas à produção, com IA integrada onde ela resolve problema de verdade.",
    twitterDescription: "Desenvolvedor full stack · AI Engineering.",
    siteName: "Portfólio Miguel Vaz",
    jobTitle: "Desenvolvedor Full Stack",
    knowsAboutAi: "Inteligência Artificial",
    ogLine: "Levo sistemas à produção de ponta a ponta, com IA integrada onde ela resolve problema de verdade.",
    ogImage: `${SITE}/og-image.png`,
    ogImageAlt: "Foto e nome de Miguel Vaz, desenvolvedor full stack, com o endereço miguelvaz.io",
  },
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    title: "Miguel Vaz · Full Stack Developer · AI Engineering",
    description:
      "Miguel Vaz, full stack developer: Google Cloud, PostgreSQL and TypeScript, with AI applied to systems that reach production. Case studies, projects and contact.",
    ogDescription:
      "Full stack developer. I take systems to production, with AI built in where it solves a real problem.",
    twitterDescription: "Full stack developer · AI Engineering.",
    siteName: "Miguel Vaz Portfolio",
    jobTitle: "Full Stack Developer",
    knowsAboutAi: "Artificial Intelligence",
    ogLine: "I take systems to production end to end, with AI built in where it solves a real problem.",
    ogImage: `${SITE}/og-image-en.png`,
    ogImageAlt: "Photo and name of Miguel Vaz, full stack developer, with the address miguelvaz.io",
  },
  es: {
    htmlLang: "es",
    ogLocale: "es_ES",
    title: "Miguel Vaz · Desarrollador Full Stack · AI Engineering",
    description:
      "Miguel Vaz, desarrollador full stack: Google Cloud, PostgreSQL y TypeScript, con IA aplicada a sistemas que llegan a producción. Casos, proyectos y contacto.",
    ogDescription:
      "Desarrollador full stack. Llevo sistemas a producción, con IA integrada donde resuelve un problema real.",
    twitterDescription: "Desarrollador full stack · AI Engineering.",
    siteName: "Portafolio de Miguel Vaz",
    jobTitle: "Desarrollador Full Stack",
    knowsAboutAi: "Inteligencia Artificial",
    ogLine: "Llevo sistemas a producción de extremo a extremo, con IA integrada donde resuelve un problema real.",
    ogImage: `${SITE}/og-image-es.png`,
    ogImageAlt: "Foto y nombre de Miguel Vaz, desarrollador full stack, con la dirección miguelvaz.io",
  },
}

export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630

/** Cor da barra do navegador: creme no tema claro, azul-marinho no escuro. */
export const THEME_COLOR = { light: "#f2efe7", dark: "#0b2340" } as const

/** Favicon, ícones e manifesto (gerados por scripts/generate-icons.mjs). Iguais na home e nos artigos. */
export const ICON_TAGS = [
  '<link rel="icon" href="/favicon.ico" sizes="32x32" />',
  '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
  '<link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48" />',
  '<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96" />',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
  '<link rel="manifest" href="/site.webmanifest" />',
  `<meta name="theme-color" content="${THEME_COLOR.light}" media="(prefers-color-scheme: light)" />`,
  `<meta name="theme-color" content="${THEME_COLOR.dark}" media="(prefers-color-scheme: dark)" />`,
]

const KNOWS_ABOUT = ["TypeScript", "Node.js", "React", "Next.js", "PostgreSQL", "Google Cloud", "Python", "LLMs", "OpenRouter", "MCP"]

/** Metas que mudam por idioma. A mesma lista gera o HTML do build e atualiza o <head> no navegador. */
export function homeMetaEntries(locale: SeoLocale) {
  const m = SEO[locale]
  const url = homeUrl(locale)
  const named: [string, string][] = [
    ["description", m.description],
    ["twitter:card", "summary_large_image"],
    ["twitter:title", m.title],
    ["twitter:description", m.twitterDescription],
    ["twitter:image", m.ogImage],
    ["twitter:image:alt", m.ogImageAlt],
  ]
  const property: [string, string][] = [
    ["og:type", "website"],
    ["og:site_name", m.siteName],
    ["og:url", url],
    ["og:title", m.title],
    ["og:description", m.ogDescription],
    ["og:image", m.ogImage],
    ["og:image:type", "image/png"],
    ["og:image:width", String(OG_IMAGE_WIDTH)],
    ["og:image:height", String(OG_IMAGE_HEIGHT)],
    ["og:image:alt", m.ogImageAlt],
    ["og:locale", m.ogLocale],
  ]
  const alternates = SEO_LOCALES.filter((l) => l !== locale).map((l) => SEO[l].ogLocale)
  return { title: m.title, canonical: url, named, property, alternates }
}

/** JSON-LD da home: Person + WebSite + ProfilePage, ligados por @id. */
export function homeJsonLd(locale: SeoLocale, personImage: string = SEO.pt.ogImage) {
  const m = SEO[locale]
  const url = homeUrl(locale)
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Miguel Vaz",
        url: `${SITE}/`,
        image: personImage,
        jobTitle: m.jobTitle,
        email: "mailto:miguelsouza7970@gmail.com",
        sameAs: SAME_AS,
        worksFor: { "@id": VELL_ID },
        knowsAbout: [...KNOWS_ABOUT.slice(0, 7), m.knowsAboutAi, ...KNOWS_ABOUT.slice(7)],
      },
      {
        "@type": "Organization",
        "@id": VELL_ID,
        name: "Vell Digital",
        url: VELL_URL,
        founder: { "@id": PERSON_ID },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE}/`,
        name: "Miguel Vaz",
        inLanguage: SEO_LOCALES.map((l) => SEO[l].htmlLang),
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: m.title,
        description: m.description,
        inLanguage: m.htmlLang,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        primaryImageOfPage: { "@type": "ImageObject", url: m.ogImage, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT },
      },
    ],
  }
}

const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
/** JSON seguro dentro de <script>: nenhum "<" fecha a tag por engano. */
export const jsonForScript = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c")

/** <head> de SEO completo de uma home, já em HTML (usado pelo build). */
export function homeHeadHtml(locale: SeoLocale, personImage?: string, indent = "    ") {
  const e = homeMetaEntries(locale)
  const lines = [
    `<title>${attr(e.title)}</title>`,
    ...e.named.filter(([n]) => n === "description").map(([n, c]) => `<meta name="${n}" content="${attr(c)}" />`),
    '<meta name="author" content="Miguel Vaz" />',
    `<link rel="canonical" href="${e.canonical}" />`,
    ...SEO_LOCALES.map((l) => `<link rel="alternate" hreflang="${SEO[l].htmlLang}" href="${homeUrl(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${homeUrl("pt")}" />`,
    ...ICON_TAGS,
    ...e.property.map(([p, c]) => `<meta property="${p}" content="${attr(c)}" />`),
    ...e.alternates.map((a) => `<meta property="og:locale:alternate" content="${a}" />`),
    ...e.named.filter(([n]) => n !== "description").map(([n, c]) => `<meta name="${n}" content="${attr(c)}" />`),
    `<script type="application/ld+json">${jsonForScript(homeJsonLd(locale, personImage))}</script>`,
  ]
  return lines.join("\n" + indent)
}
