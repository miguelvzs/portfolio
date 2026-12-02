import type { Messages, NavId } from "@/lib/i18n-types"
import type { ExperienceCopy, LinkCopy, SocialProjectCopy } from "@/lib/copy-types"
import { profile, navItems } from "@/lib/first-fold-content"
import { MORADA_OG, PROJECT_SVGS, PROJECT_THUMBS, type ImageSize, type MediaSvg } from "@/lib/media"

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
  /** Legenda visível abaixo da miniatura. */
  thumbCaption?: string
  /** A miniatura vira link, com nome acessível curto. */
  thumbLink?: LinkCopy
  /** Links públicos; quando existem, substituem href/displayUrl. */
  links?: LinkCopy[]
  ogVariant?: "pt" | "en" | "es"
}

export type AiProject = {
  slug: "validador-registros-tabulares" | "pipeline-tendencia-conteudo"
  name: string
  description: string
  role: string
  links: LinkCopy[]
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
    highlight: true,
    // A imagem de divulgação do idioma ativo entra em buildContent (ogVariant).
    thumb: MORADA_OG.pt,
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
    thumb: PROJECT_THUMBS.vellfinancing,
  },
]

const olderMeta: Omit<ProductProject, "description" | "role">[] = [
  { slug: "cortex", name: "Cortex", thumb: PROJECT_THUMBS.cortex, href: "https://cortex-demo-eight.vercel.app/", displayUrl: "cortex-demo-eight.vercel.app" },
  { slug: "modus", name: "Modus", thumb: PROJECT_THUMBS.modus, href: "https://plataformamodus.vercel.app/?demo", displayUrl: "plataformamodus.vercel.app" },
  { slug: "elos", name: "ELOS", thumb: PROJECT_THUMBS.elos, href: "https://elosgestao.netlify.app/", displayUrl: "elosgestao.netlify.app" },
  { slug: "assistenteEstudos", name: "", thumb: PROJECT_THUMBS.assistenteEstudos },
  { slug: "tocaAi", name: "" },
]

const socialThumbs: Record<SocialProjectCopy["slug"], ImageSize | MediaSvg> = {
  "site-crie": PROJECT_THUMBS.crieSite,
  "sistema-demandas-crie": PROJECT_SVGS.crieDemandas,
  "poo-visual": PROJECT_THUMBS.pooVisual,
}

type AiMeta = Pick<AiProject, "slug" | "name"> & { diagramMedia?: MediaSvg }

const aiMeta: AiMeta[] = [
  {
    slug: "validador-registros-tabulares",
    name: "Validador de Pedidos",
  },
  {
    slug: "pipeline-tendencia-conteudo",
    name: "Radar de Tendência",
    diagramMedia: PROJECT_SVGS.radar,
  },
]

export type LocalizedContent = {
  profile: typeof profile & { role: string }
  nav: { id: NavId; href: string; label: string }[]
  productProjects: ProductProject[]
  olderProjects: ProductProject[]
  socialProjects: ProductProject[]
  aiProjects: AiProject[]
  experience: ExperienceCopy[]
}

export function buildContent(t: Messages): LocalizedContent {
  return {
    profile: { ...profile, role: t.profile.role },
    nav: navItems.map((item) => ({ ...item, label: t.nav[item.id] })),
    productProjects: productMeta.map((p) => {
      const copy: ProductProject = { ...p, ...t.projects.products[p.slug as keyof typeof t.projects.products] }
      return copy.ogVariant ? { ...copy, thumb: MORADA_OG[copy.ogVariant] } : copy
    }),
    olderProjects: olderMeta.map((p) => {
      const copy = t.projects.older[p.slug as keyof typeof t.projects.older]
      return { ...p, ...copy, name: copy.title ?? p.name }
    }),
    socialProjects: t.projects.social.items.map(({ slug, title, ...copy }) => ({ slug, name: title, ...copy, thumb: socialThumbs[slug as SocialProjectCopy["slug"]] })),
    aiProjects: aiMeta.map(({ diagramMedia, ...p }) => {
      const { diagram, ...copy } = t.projects.ai[p.slug]
      return { ...p, ...copy, diagram: diagramMedia && diagram ? { media: diagramMedia, ...diagram } : undefined }
    }),
    experience: t.experience.items,
  }
}
