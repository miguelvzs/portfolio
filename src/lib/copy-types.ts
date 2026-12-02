// Formas compartilhadas pelo texto em PT e EN.

export type ArcKey = "problema" | "fiz" | "fizemos" | "restricao" | "decisao" | "decisoes" | "erro" | "fora" | "resultado"

/** note: explicação curta da etapa, só com fatos já aprovados no caso (deixa o fluxo interativo). */
export type FlowStep = { label: string; mine?: boolean; note?: string }

export type CaseCopy = {
  slug: "vell" | "morada" | "studoo" | "quebra-gelo"
  title: string
  intro: string
  flowLabel?: string
  flow?: FlowStep[]
  /** Etapa aberta de início no fluxo interativo. */
  flowStart?: number
  body?: string
  arc: [ArcKey, string][]
  stack?: string
  link?: { href: string; label: string }
  image?: { alt: string; caption: string }
  /**
   * Galeria de telas e diagramas do caso. A mídia fica em src/lib/media.ts (CASE_GALLERIES),
   * na mesma ordem de shots. Quando existe, substitui image.
   */
  gallery?: { label: string; shots: GalleryShotCopy[] }
}

/**
 * tab: rótulo curto da aba; alt: o que a tela mostra; caption: legenda visível.
 * legends: rótulos numerados de um diagrama sem texto (mesma ordem dos números da arte).
 */
export type GalleryShotCopy = { tab: string; alt: string; caption: string; legends?: string[] }

export type ExperienceCopy = {
  period?: string
  role: string
  org: string
  desc: string
  highlights?: string[]
  more?: string[]
}

export type ProductCopy = {
  /** Texto corrido do card. Nos cards estruturados (problem, did, decision, result), fica de fora. */
  description?: string
  role: string
  problem?: string
  did?: string
  decision?: string
  result?: string
  /** Texto alternativo da miniatura do card (a imagem fica em content.ts). Sem ele, a miniatura é decorativa. */
  thumbAlt?: string
}

export type AiProjectCopy = {
  description: string
  role: string
  highlights: string[]
  diagramSteps: string[]
  problem?: string
  decision?: string
  /** Nome acessível do fluxo em texto (diagramSteps). */
  diagramAlt?: string
  /**
   * Diagrama SVG opcional, sem texto na arte (a mídia fica em content.ts, aiMeta).
   * legends: rótulos numerados em HTML; quando existe, substitui o fluxo em texto.
   */
  diagram?: { alt: string; caption?: string; legends?: string[] }
}

export type NoteCopy = {
  title: string
  summary: string
  href?: string
}

/** As 7 skills satélites que aparecem no explorador do método (as 9 estão no artigo). */
export type SkillId =
  | "especificar-e-planejar"
  | "refatorar-frontend"
  | "desenhar-jornadas"
  | "validar-e-versionar"
  | "seguranca-e-integracoes"
  | "implantar-e-pilotar"
  | "coordenar-agentes"
