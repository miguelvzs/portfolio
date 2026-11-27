// Gera src/lib/cn-primeira-dobra.ts: as classes que o menu e a capa pedem ao cn(), já resolvidas pelo
// tailwind-merge do projeto. Assim a primeira pintura não espera a inicialização do tailwind-merge.
// Requer o Playwright: npx -y playwright@1.65.0 install chromium && npm i --no-save playwright@1.65.0
// Uso: npm run generate:cn (depois, npm run build normalmente).
import { execSync } from "node:child_process"
import fs from "node:fs"
import http from "node:http"
import path from "node:path"
import { chromium } from "playwright"
import { twMerge } from "tailwind-merge"

const ROOT = path.resolve(import.meta.dirname, "..")
const OUT_TS = path.join(ROOT, "src/lib/cn-primeira-dobra.ts")
const CAPTURE_DIR = path.join(ROOT, "node_modules/.cn-capture")
const write = (map) =>
  fs.writeFileSync(
    OUT_TS,
    "// Gerado por scripts/cn-primeira-dobra.mjs (npm run generate:cn). Não editar à mão.\n" +
      "export const FIRST_FOLD_CLASSES: Record<string, string> = " + JSON.stringify(map, null, 2) + "\n",
  )

// 1) Build de captura com a tabela vazia, para todo cn() passar pelo registro.
write({})
execSync(`npx vite build --outDir "${CAPTURE_DIR}" --emptyOutDir`, { cwd: ROOT, stdio: "inherit", env: { ...process.env, VITE_CN_CAPTURE: "1" } })

// 2) Abre a home em todos os idiomas, temas e larguras e junta o que o menu e a capa pediram.
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" }
const server = http.createServer((req, res) => {
  let f = path.join(CAPTURE_DIR, decodeURIComponent(new URL(req.url, "http://x").pathname))
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(CAPTURE_DIR, "index.html")
  res.writeHead(200, { "Content-Type": mime[path.extname(f)] || "application/octet-stream" }).end(fs.readFileSync(f))
})
await new Promise((r) => server.listen(0, "127.0.0.1", r))
const browser = await chromium.launch()
const inputs = new Set()
for (const locale of ["pt", "en", "es"]) for (const theme of ["dark", "light"]) for (const width of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width, height: 844 } })
  await ctx.addInitScript(([t, l]) => { localStorage.setItem("theme", t); localStorage.setItem("locale", l) }, [theme, locale])
  const page = await ctx.newPage()
  await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: "networkidle" })
  for (const s of await page.evaluate(() => window.__cnInputs || [])) inputs.add(s)
  await ctx.close()
}
await browser.close()
server.close()
fs.rmSync(CAPTURE_DIR, { recursive: true, force: true })

// 3) Resolve cada entrada com o tailwind-merge do projeto e grava a tabela.
const map = Object.fromEntries([...inputs].sort().map((s) => [s, twMerge(s)]))
write(map)
console.log(`${Object.keys(map).length} combinações de classe da primeira dobra gravadas em src/lib/cn-primeira-dobra.ts`)
