// Gera as imagens de compartilhamento (1200 x 630) a partir de scripts/og-image.html, num navegador,
// para usarem as mesmas fontes do site (Geist e Geist Mono): public/og-image.png (PT),
// public/og-image-en.png (EN) e public/og-image-es.png (ES). Textos em src/lib/seo.ts.
// Requer o Playwright: npx -y playwright@1.65.0 install chromium && npm i --no-save playwright@1.65.0
import path from "node:path"
import { pathToFileURL } from "node:url"
import { chromium } from "playwright"
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, SEO, SEO_LOCALES } from "../src/lib/seo.ts"

const TEMPLATE = path.resolve(import.meta.dirname, "og-image.html")
const PUBLIC = path.resolve(import.meta.dirname, "../public")

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT } })
await page.goto(pathToFileURL(TEMPLATE).href, { waitUntil: "load" })
for (const locale of SEO_LOCALES) {
  const m = SEO[locale]
  await page.evaluate(({ lang, role, line }) => {
    document.documentElement.lang = lang
    document.querySelector(".role").textContent = role
    document.querySelector(".line").textContent = line
  }, { lang: m.htmlLang, role: `${m.jobTitle} · AI Engineering`, line: m.ogLine })
  await page.evaluate(() => document.fonts.ready)
  const out = path.join(PUBLIC, new URL(m.ogImage).pathname)
  await page.screenshot({ path: out })
  console.log(`OG ${locale} gerada em ${out}`)
}
await browser.close()
