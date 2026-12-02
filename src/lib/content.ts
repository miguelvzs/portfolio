import type { Messages, NavId } from "@/lib/i18n-types"
import type { ExperienceCopy } from "@/lib/copy-types"
import { profile, navItems } from "@/lib/first-fold-content"
import { PROJECT_SVGS, PROJECT_THUMBS, type ImageSize, type MediaSvg } from "@/lib/media"

export { profile, navItems }

export type ProductProject = {
  slug: string
  name: string
  description?: string
  role: string
  problem?: string
  did?: string
  decision?: string
  result?: string
  href?: string
  displayUrl?: string
  /** Produto em beta: ganha destaque visual no card, sem etiqueta de status. */
  highlight?: boolean
  /** Miniatura 16:10: captura real (carregada só perto da tela) ou esquema SVG inline. */
  thumb?: ImageSize | MediaSvg
  /** Texto alternativo da miniatura; sem ele, ela é decorativa (o título do card já nomeia o projeto). */
  thumbAlt?: string
  /** Âncora do caso completo nesta página (ex.: "#morada"). */
  caseHref?: string
}

export type AiProject = {
  slug: "validador-registros-tabulares" | "pipeline-tendencia-conteudo"
  name: string
  description: string
  role: string
  repoUrl: string
  highlights: string[]
  diagramSteps: string[]
  problem?: string
  decision?: string
  diagramAlt?: string
  /** Diagrama SVG opcional (adaptado ao tema), com o texto do idioma ativo. */
  diagram?: { media: MediaSvg; alt: string; caption?: string; legends?: string[] }
}

const productMeta: Omit<ProductProject, "description" | "role">[] = [
  {
    slug: "morada",
    name: "Morada",
    href: "https://getmorada.app/beta",
    displayUrl: "getmorada.app/beta",
    highlight: true,
    thumb: PROJECT_THUMBS.morada,
    caseHref: "#morada",
  },
  {
    slug: "studoo",
    name: "Studoo",
    highlight: true,
    thumb: PROJECT_THUMBS.studoo,
    caseHref: "#studoo",
  },
  {
    slug: "vellfinancing",
    name: "MV Financing",
    href: "https://github.com/miguelvzs/vellfinancing",
    displayUrl: "github.com/miguelvzs/vellfinancing",
    thumb: PROJECT_SVGS.vellfinancing,
  },
]

const olderMeta: Omit<ProductProject, "description" | "role">[] = [
  { slug: "cortex", name: "Cortex", thumb: PROJECT_THUMBS.cortex, href: "https://cortex-demo-eight.vercel.app/", displayUrl: "cortex-demo-eight.vercel.app" },
  { slug: "modus", name: "Modus", thumb: PROJECT_THUMBS.modus, href: "https://plataformamodus.vercel.app/?demo", displayUrl: "plataformamodus.vercel.app" },
  { slug: "elos", name: "ELOS", thumb: PROJECT_THUMBS.elos, href: "https://elosgestao.netlify.app/", displayUrl: "elosgestao.netlify.app" },
]

type AiMeta = Omit<AiProject, "description" | "role" | "highlights" | "diagramSteps" | "diagram"> & { diagramMedia?: MediaSvg }

const aiMeta: AiMeta[] = [
  {
    slug: "validador-registros-tabulares",
    name: "Validador de Pedidos",
    repoUrl: "https://github.com/miguelvzs/validador-registros-tabulares",
  },
  {
    slug: "pipeline-tendencia-conteudo",
    name: "Radar de Tendência",
    repoUrl: "https://github.com/miguelvzs/pipeline-tendencia-conteudo",
    diagramMedia: PROJECT_SVGS.radar,
  },
]

export type LocalizedContent = {
  profile: typeof profile & { role: string }
  nav: { id: NavId; href: string; label: string }[]
  productProjects: ProductProject[]
  olderProjects: ProductProject[]
  aiProjects: AiProject[]
  experience: ExperienceCopy[]
}

export function buildContent(t: Messages): LocalizedContent {
  return {
    profile: { ...profile, role: t.profile.role },
    nav: navItems.map((item) => ({ ...item, label: t.nav[item.id] })),
    productProjects: productMeta.map((p) => ({ ...p, ...t.projects.products[p.slug as keyof typeof t.projects.products] })),
    olderProjects: olderMeta.map((p) => ({ ...p, ...t.projects.older[p.slug as keyof typeof t.projects.older] })),
    aiProjects: aiMeta.map(({ diagramMedia, ...p }) => {
      const { diagram, ...copy } = t.projects.ai[p.slug]
      return { ...p, ...copy, diagram: diagramMedia && diagram ? { media: diagramMedia, ...diagram } : undefined }
    }),
    experience: t.experience.items,
  }
}
