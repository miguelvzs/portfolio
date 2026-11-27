// Formas compartilhadas pelo texto em PT e EN.

export type ArcKey = "problema" | "restricao" | "decisao" | "erro" | "fora" | "resultado"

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
}

export type ExperienceCopy = {
  period?: string
  role: string
  org: string
  desc: string
  highlights?: string[]
  more?: string[]
}

export type ProductCopy = {
  description: string
  role: string
}

export type AiProjectCopy = {
  description: string
  role: string
  highlights: string[]
  diagramSteps: string[]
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
