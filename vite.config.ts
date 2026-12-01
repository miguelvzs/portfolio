import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SEO, SEO_LOCALES, SITE, homeHeadHtml, type SeoLocale } from './src/lib/seo.ts'

const PLACEHOLDER = '<!--seo-head-->'

// Uma home estática por idioma: dist/index.html (pt-BR), dist/en/index.html e dist/es/index.html.
// O corpo é o mesmo app; o <head> (title, description, canonical, hreflang, Open Graph, Twitter e
// JSON-LD) já sai no idioma da URL, sem depender de JavaScript.
function homePorIdioma(): Plugin {
  const render = (html: string, locale: SeoLocale, personImage?: string) =>
    html
      .replace('<html lang="pt-BR">', `<html lang="${SEO[locale].htmlLang}">`)
      .replace(PLACEHOLDER, homeHeadHtml(locale, personImage))
  return {
    name: 'home-por-idioma',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        // No dev server não há bundle: a home sai em português e o app ajusta o idioma.
        return ctx.server ? render(html, 'pt') : html
      },
    },
    generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') throw new Error('home-por-idioma: index.html não encontrado no bundle')
      const html = String(index.source)
      if (!html.includes(PLACEHOLDER)) throw new Error('home-por-idioma: marcador <!--seo-head--> ausente')
      const avatar = Object.values(bundle).find((f) => f.type === 'asset' && /(^|\/)avatar-[^/]+\.webp$/.test(f.fileName))
      const personImage = avatar ? `${SITE}/${avatar.fileName}` : undefined
      index.source = render(html, 'pt', personImage)
      for (const locale of SEO_LOCALES) {
        if (locale === 'pt') continue
        this.emitFile({ type: 'asset', fileName: `${locale}/index.html`, source: render(html, locale, personImage) })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), homePorIdioma()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
