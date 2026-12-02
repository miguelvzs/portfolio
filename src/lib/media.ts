// Mídia dos casos e dos projetos: arquivo, tamanho real e formato. O texto (alt, legenda, rótulo)
// fica nas mensagens de cada idioma, na mesma ordem. Imagens reais com dados fictícios ou públicos,
// nunca de cliente. Tudo aqui fica abaixo da primeira dobra e carrega com loading="lazy".
import vellHeroDesktop from "@/assets/casos/vell-hero-desktop.webp"
import vellHeroMobile from "@/assets/casos/vell-hero-mobile.webp"
import vellVersoes from "@/assets/casos/vell-versoes.webp"
import vellProcesso from "@/assets/casos/vell-processo.webp"
import moradaSaldo from "@/assets/casos/morada-saldo-tela.webp"
import moradaJornada from "@/assets/casos/morada-jornada.webp"
import moradaFinancas from "@/assets/casos/morada-financas.webp"
import studooMapa from "@/assets/casos/studoo-mapa.webp"
import studooPonte from "@/assets/casos/studoo-ponte.webp"
import studooEnsine from "@/assets/casos/studoo-ensine.webp"
import quebraGeloMapa from "@/assets/casos/quebra-gelo-mapa.webp"
import quebraGeloPalco from "@/assets/casos/quebra-gelo-palco.webp"
import quebraGeloCiclo from "@/assets/diagramas/quebra-gelo-arquitetura.svg?raw"
import quebraGeloCicloVertical from "@/assets/diagramas/quebra-gelo-arquitetura-vertical.svg?raw"
import radar from "@/assets/diagramas/radar-arquitetura.svg?raw"
import radarVertical from "@/assets/diagramas/radar-arquitetura-vertical.svg?raw"
import crieDemandas from "@/assets/diagramas/crie-demandas.svg?raw"
import moradaOgPt from "@/assets/projetos/morada-og-pt.webp"
import moradaOgEn from "@/assets/projetos/morada-og-en.webp"
import moradaOgEs from "@/assets/projetos/morada-og-es.webp"
import studooOg from "@/assets/projetos/studoo-og.webp"
import mvFinancingDemo from "@/assets/projetos/mvfinancing-demo.webp"
import crieSite from "@/assets/projetos/crie-site.webp"
import pooVisual from "@/assets/projetos/poo-visual.webp"
import assistenteEstudos from "@/assets/projetos/assistente-estudos.webp"
import cortex from "@/assets/projetos/cortex.webp"
import modus from "@/assets/projetos/modus.webp"
import elos from "@/assets/projetos/elos.webp"
import type { CaseCopy } from "@/lib/copy-types"

export type ImageSize = {
  src: string
  width: number
  height: number
  /** Enquadramento no recorte 16:10 (object-position), quando o padrão "topo, centro" corta algo importante. */
  position?: string
  /** "native": mostra a imagem inteira na proporção dela (imagens de divulgação 1200×630, sem corte). */
  aspect?: "native"
}

/**
 * Tela real. "wide": tela de desktop, ocupa a largura do card; "phone": tela de celular, em coluna estreita.
 * "mobile": captura da mesma página em 390 px, servida abaixo de 640 px para o texto continuar legível.
 * "thumb": miniatura opcional para o seletor da galeria; sem ela, o seletor mostra só o rótulo.
 */
export type MediaImage = ImageSize & {
  kind: "image"
  frame: "wide" | "phone"
  mobile?: ImageSize
  thumb?: ImageSize
}

/**
 * Diagrama SVG inline (importado com ?raw), do próprio repositório. Para seguir o tema claro/escuro,
 * a arte usa as variáveis --dg-* definidas em src/index.css (com fallback para a cor do sistema).
 * width/height são a proporção do viewBox, para reservar o espaço. "mobile": versão empilhada,
 * usada abaixo de 640 px.
 */
export type MediaSvg = { kind: "svg"; markup: string; width: number; height: number; mobile?: Omit<MediaSvg, "kind" | "mobile"> }

export type CaseMedia = MediaImage | MediaSvg

/** Imagem única de um caso sem galeria (texto em item.image). Hoje todos os casos têm galeria. */
export const CASE_IMAGES: Partial<Record<CaseCopy["slug"], MediaImage>> = {}

const wide = (src: string): MediaImage => ({ kind: "image", frame: "wide", src, width: 1280, height: 720 })
const phone = (src: string, height: number): MediaImage => ({ kind: "image", frame: "phone", src, width: 640, height })

/** Galeria de cada caso (texto em item.gallery.shots, mesma ordem). Quando existe, substitui item.image. */
export const CASE_GALLERIES: Partial<Record<CaseCopy["slug"], CaseMedia[]>> = {
  vell: [
    { ...wide(vellHeroDesktop), mobile: { src: vellHeroMobile, width: 640, height: 1138 } },
    wide(vellVersoes),
    wide(vellProcesso),
  ],
  morada: [phone(moradaSaldo, 1224), phone(moradaJornada, 1135), phone(moradaFinancas, 1224)],
  studoo: [wide(studooMapa), wide(studooPonte), wide(studooEnsine)],
  "quebra-gelo": [
    wide(quebraGeloMapa),
    wide(quebraGeloPalco),
    {
      kind: "svg",
      markup: quebraGeloCiclo,
      width: 948,
      height: 180,
      mobile: { markup: quebraGeloCicloVertical, width: 324, height: 568 },
    },
  ],
}

/** Imagens de divulgação oficiais (Open Graph, 1200×630), mostradas inteiras, sem corte. */
const og = (src: string): ImageSize => ({ src, width: 1200, height: 630, aspect: "native" })
export const MORADA_OG = { pt: og(moradaOgPt), en: og(moradaOgEn), es: og(moradaOgEs) }

/** Miniaturas dos cards de Projetos (16:10, salvo as de divulgação). */
export const PROJECT_THUMBS = {
  studoo: og(studooOg),
  vellfinancing: { src: mvFinancingDemo, width: 1280, height: 800 },
  crieSite: { src: crieSite, width: 1280, height: 800 },
  pooVisual: { src: pooVisual, width: 1280, height: 800 },
  cortex: { src: cortex, width: 1200, height: 750 },
  modus: { src: modus, width: 1200, height: 750 },
  elos: { src: elos, width: 1200, height: 750 },
  assistenteEstudos: { src: assistenteEstudos, width: 1200, height: 750 },
} satisfies Record<string, ImageSize>

export const PROJECT_SVGS = {
  crieDemandas: { kind: "svg", markup: crieDemandas, width: 640, height: 400 },
  radar: {
    kind: "svg",
    markup: radar,
    width: 1444,
    height: 180,
    mobile: { markup: radarVertical, width: 324, height: 864 },
  },
} satisfies Record<string, MediaSvg>
