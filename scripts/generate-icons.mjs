// Gera favicon, ícones de tela inicial e manifesto em public/ a partir de 4 SVGs de origem.
// Uso: npm run generate:icons                 (usa os SVGs versionados em scripts/icons/)
//      npm run generate:icons -- <pasta>      (copia os 4 SVGs da pasta para scripts/icons/ e gera)
// A pasta precisa ter favicon.svg (adaptativo claro/escuro), icon-small.svg (favicon em bitmap),
// icon-standard.svg (512, opaco) e icon-maskable.svg (512, opaco, marca dentro da zona segura).
import fs from "node:fs"
import path from "node:path"
import sharp from "sharp"

const ROOT = path.resolve(import.meta.dirname, "..")
const SRC = path.join(ROOT, "scripts/icons")
const PUBLIC = path.join(ROOT, "public")
// Azul-marinho do tema escuro (--background em src/index.css), também usado no theme-color.
const NAVY = "#0b2340"
const FILES = ["favicon.svg", "icon-small.svg", "icon-standard.svg", "icon-maskable.svg"]

const from = process.argv[2]
if (from) {
  // Confere os 4 SVGs antes de copiar qualquer um: pasta incompleta não altera scripts/icons/ nem public/.
  const missing = FILES.filter((f) => !fs.existsSync(path.resolve(from, f)))
  if (missing.length) throw new Error(`Faltam em ${from}: ${missing.join(", ")}. Nada foi alterado.`)
  fs.mkdirSync(SRC, { recursive: true })
  for (const f of FILES) fs.copyFileSync(path.resolve(from, f), path.join(SRC, f))
  console.log(`SVGs copiados de ${from} para scripts/icons/`)
}
for (const f of FILES) if (!fs.existsSync(path.join(SRC, f))) throw new Error(`Falta scripts/icons/${f}`)

const svg = (f) => fs.readFileSync(path.join(SRC, f))
const viewBoxSize = (buf) => {
  const m = /viewBox="\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)"/.exec(buf.toString())
  if (!m) throw new Error("SVG sem viewBox")
  return Number(m[1])
}

// Rasteriza o SVG direto no tamanho final (densidade calculada), sem reduzir um bitmap grande.
async function png(file, size, { opaque = false } = {}) {
  const buf = svg(file)
  let img = sharp(buf, { density: (72 * size) / viewBoxSize(buf) }).resize(size, size, { fit: "fill" })
  if (opaque) img = img.flatten({ background: "#000000" }).removeAlpha()
  return img.png({ compressionLevel: 9, palette: false }).toBuffer()
}

// .ico com PNGs embutidos (formato aceito por todos os navegadores atuais desde o Windows Vista).
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i
    header.writeUInt8(size >= 256 ? 0 : size, e)
    header.writeUInt8(size >= 256 ? 0 : size, e + 1)
    header.writeUInt8(0, e + 2)
    header.writeUInt8(0, e + 3)
    header.writeUInt16LE(1, e + 4)
    header.writeUInt16LE(32, e + 6)
    header.writeUInt32LE(data.length, e + 8)
    header.writeUInt32LE(offset, e + 12)
    offset += data.length
  })
  return Buffer.concat([header, ...images.map((im) => im.data)])
}

const out = (name, data) => {
  fs.writeFileSync(path.join(PUBLIC, name), data)
  console.log(`public/${name}  ${data.length} B`)
}

out("favicon.svg", svg("favicon.svg"))
out("favicon.ico", ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png("icon-small.svg", size) })))))
out("favicon-48.png", await png("icon-small.svg", 48))
out("favicon-96.png", await png("icon-small.svg", 96))
out("apple-touch-icon.png", await png("icon-standard.svg", 180, { opaque: true }))
out("icon-192.png", await png("icon-standard.svg", 192, { opaque: true }))
out("icon-512.png", await png("icon-standard.svg", 512, { opaque: true }))
out("icon-512-maskable.png", await png("icon-maskable.svg", 512, { opaque: true }))

const manifest = {
  name: "Miguel Vaz",
  short_name: "Miguel Vaz",
  id: "/",
  start_url: "/",
  scope: "/",
  display: "standalone",
  theme_color: NAVY,
  background_color: NAVY,
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
}
out("site.webmanifest", Buffer.from(JSON.stringify(manifest, null, 2) + "\n"))
