// Gera os artigos estáticos em public/artigos/<slug>/ (PT), /en/ e /es/.
// Uso: npm run generate:articles
// O texto de cada artigo fica em scripts/artigos/content/<slug>.mjs; aqui fica só a casca.
import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { ICON_TAGS, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, PERSON_ID, SEO, SITE, WEBSITE_ID, homePath, homeUrl } from "../../src/lib/seo.ts"
const ROOT = path.resolve(import.meta.dirname, "../../public/artigos")
const ORDER = ["migracao-cloud-run", "ia-em-producao-com-prova", "metodo-miguel"]
const LOCALES = ["pt", "en", "es"]

const UI = {
  pt: {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    back: "Voltar ao portfólio",
    skip: "Pular para o artigo",
    langNav: "Idioma do artigo",
    themeLight: "Ativar tema claro",
    themeDark: "Ativar tema escuro",
    eyebrow: "Notas",
    by: "Miguel Vaz",
    sources: "De onde vêm os fatos",
    more: "Outros artigos",
    footer: "Escrito por",
    role: "desenvolvedor full stack",
    names: { pt: "Português", en: "English", es: "Español" },
  },
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    back: "Back to the portfolio",
    skip: "Skip to the article",
    langNav: "Article language",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    eyebrow: "Notes",
    by: "Miguel Vaz",
    sources: "Where the facts come from",
    more: "Other articles",
    footer: "Written by",
    role: "full stack developer",
    names: { pt: "Português", en: "English", es: "Español" },
  },
  es: {
    htmlLang: "es",
    ogLocale: "es_ES",
    back: "Volver al portafolio",
    skip: "Saltar al artículo",
    langNav: "Idioma del artículo",
    themeLight: "Activar tema claro",
    themeDark: "Activar tema oscuro",
    eyebrow: "Notas",
    by: "Miguel Vaz",
    sources: "De dónde vienen los datos",
    more: "Otros artículos",
    footer: "Escrito por",
    role: "desarrollador full stack",
    names: { pt: "Português", en: "English", es: "Español" },
  },
}

const urlFor = (slug, locale) => `/artigos/${slug}/${locale === "pt" ? "" : locale + "/"}`
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")

const articles = {}
for (const slug of ORDER) {
  const mod = await import(pathToFileURL(path.resolve(import.meta.dirname, "content", `${slug}.mjs`)).href)
  articles[slug] = mod.default
}

const ARROW_LEFT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'
const SUN = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
const MOON = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'

function page(slug, locale) {
  const a = articles[slug][locale]
  const ui = UI[locale]
  const url = SITE + urlFor(slug, locale)
  const alternates = LOCALES.map(
    (l) => `    <link rel="alternate" hreflang="${UI[l].htmlLang}" href="${SITE + urlFor(slug, l)}" />`,
  ).join("\n")
  const langLinks = LOCALES.map((l) => {
    const current = l === locale ? ' aria-current="page"' : ""
    return `<li><a href="${urlFor(slug, l)}" hreflang="${UI[l].htmlLang}" lang="${UI[l].htmlLang}" data-locale="${l}"${current}>${l.toUpperCase()}<span class="sr-only"> · ${ui.names[l]}</span></a></li>`
  }).join("")
  const others = ORDER.filter((s) => s !== slug)
    .map((s) => `<li><a href="${urlFor(s, locale)}">${articles[s][locale].title}</a></li>`)
    .join("\n          ")
  const seo = SEO[locale]
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: a.title,
    description: a.description,
    inLanguage: ui.htmlLang,
    datePublished: a.isoDate,
    image: { "@type": "ImageObject", url: seo.ogImage, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT },
    author: { "@type": "Person", "@id": PERSON_ID, name: "Miguel Vaz", url: SITE + "/" },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, url: SITE + "/", name: "Miguel Vaz" },
    mainEntityOfPage: url,
  }
  const ogAlternates = LOCALES.filter((l) => l !== locale)
    .map((l) => `    <meta property="og:locale:alternate" content="${UI[l].ogLocale}" />`)
    .join("\n")

  return `<!doctype html>
<html lang="${ui.htmlLang}" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(a.title)} · Miguel Vaz</title>
    <meta name="description" content="${esc(a.description)}" />
    <meta name="author" content="Miguel Vaz" />
    <link rel="canonical" href="${url}" />
${alternates}
    <link rel="alternate" hreflang="x-default" href="${SITE + urlFor(slug, "pt")}" />
${ICON_TAGS.map((tag) => "    " + tag).join("\n")}
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Miguel Vaz" />
    <meta property="og:locale" content="${ui.ogLocale}" />
${ogAlternates}
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(a.title)}" />
    <meta property="og:description" content="${esc(a.ogDescription ?? a.description)}" />
    <meta property="og:image" content="${seo.ogImage}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />
    <meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />
    <meta property="og:image:alt" content="${esc(seo.ogImageAlt)}" />
    <meta property="article:published_time" content="${a.isoDate}" />
    <meta property="article:author" content="${SITE}/" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(a.title)}" />
    <meta name="twitter:description" content="${esc(a.ogDescription ?? a.description)}" />
    <meta name="twitter:image" content="${seo.ogImage}" />
    <meta name="twitter:image:alt" content="${esc(seo.ogImageAlt)}" />
    <script>
      try {
        var t = localStorage.getItem("theme")
        var dark = t === "dark" || t === "light" ? t === "dark" : !window.matchMedia("(prefers-color-scheme: light)").matches
        document.documentElement.classList.toggle("dark", dark)
        document.documentElement.style.colorScheme = dark ? "dark" : "light"
        document.querySelectorAll('meta[name="theme-color"]').forEach(function (n) { n.setAttribute("content", dark ? "#0b2340" : "#f2efe7") })
        localStorage.setItem("locale", "${locale}")
      } catch (e) {}
    </script>
    <link rel="preload" href="/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/artigos/artigo.css" />
    <script defer src="/artigos/artigo.js"></script>
    <script defer src="/_vercel/insights/script.js"></script>
    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
  </head>
  <body>
    <a class="skip" href="#artigo">${ui.skip}</a>
    <header class="topbar">
      <a class="back" href="${homePath(locale)}#notes">${ARROW_LEFT}${ui.back}</a>
      <div class="tools">
        <nav aria-label="${ui.langNav}"><ul class="langs">${langLinks}</ul></nav>
        <button type="button" class="theme" data-theme-toggle data-label-light="${ui.themeLight}" data-label-dark="${ui.themeDark}" aria-label="${ui.themeLight}">${SUN}${MOON}</button>
      </div>
    </header>
    <main id="artigo">
      <article>
        <p class="eyebrow">${ui.eyebrow}</p>
        <h1>${a.title}</h1>
        <p class="meta">${ui.by} · ${a.date}</p>
        <p class="lead">${a.lead}</p>
${a.body.trim().replace(/^(?=.)/gm, "        ")}
        <section class="sources" aria-labelledby="fontes">
          <h2 id="fontes">${ui.sources}</h2>
          <p>${a.sources}</p>
        </section>
      </article>
      <nav class="more" aria-labelledby="mais">
        <h2 id="mais">${ui.more}</h2>
        <ul>
          ${others}
        </ul>
      </nav>
    </main>
    <footer class="site">
      ${ui.footer} <a href="${homePath(locale)}">Miguel Vaz</a>, ${ui.role}. <a href="https://linkedin.com/in/miguelvzs" rel="noopener noreferrer">LinkedIn</a> · <a href="https://github.com/miguelvzs" rel="noopener noreferrer">GitHub</a>
    </footer>
  </body>
</html>
`
}

let count = 0
for (const slug of ORDER) {
  for (const locale of LOCALES) {
    const dir = path.join(ROOT, slug, locale === "pt" ? "" : locale)
    fs.mkdirSync(dir, { recursive: true })
    const html = page(slug, locale)
    if (/[—–“”]/.test(html)) {
      throw new Error(`${slug}/${locale}: travessão ou aspas curvas no texto (régua do humanizer)`)
    }
    fs.writeFileSync(path.join(dir, "index.html"), html)
    count++
  }
}

// Sitemap: as 3 homes + os 9 artigos, cada URL com as versões nos outros idiomas (hreflang).
const groups = [LOCALES.map((l) => homeUrl(l)), ...ORDER.map((slug) => LOCALES.map((l) => SITE + urlFor(slug, l)))]
const entry = (loc, group, isHome) => {
  const links = [
    ...LOCALES.map((l, i) => `    <xhtml:link rel="alternate" hreflang="${UI[l].htmlLang}" href="${group[i]}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${group[0]}" />`,
  ].join("\n")
  return `  <url>
    <loc>${loc}</loc>
${links}
    <changefreq>${isHome ? "monthly" : "yearly"}</changefreq>
    <priority>${isHome ? "1.0" : "0.7"}</priority>
  </url>`
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${groups.flatMap((group, g) => group.map((loc) => entry(loc, group, g === 0))).join("\n")}
</urlset>
`
fs.writeFileSync(path.resolve(ROOT, "../sitemap.xml"), sitemap)
console.log(`${count} páginas de artigo e sitemap (${groups.flat().length} URLs) gerados.`)
