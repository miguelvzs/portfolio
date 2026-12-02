// Mídia dos casos e dos projetos: arquivo, tamanho real e formato. O texto (alt, legenda, rótulo)
// fica nas mensagens de cada idioma, na mesma ordem. Imagens reais com dados fictícios ou públicos,
// nunca de cliente. Tudo aqui fica abaixo da primeira dobra e carrega com loading="lazy".
import moradaSaldo from "@/assets/morada-saldo.webp"
import vellSite from "@/assets/vell-site.webp"
import vellSiteMobile from "@/assets/vell-site-mobile.webp"
import type { CaseCopy } from "@/lib/copy-types"

export type ImageSize = { src: string; width: number; height: number }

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
 * Diagrama SVG inline (importado com ?raw). Para seguir o tema claro/escuro, o SVG usa
 * currentColor ou as variáveis do site (var(--color-brand), var(--color-foreground) etc.)
 * em vez de cores fixas. width/height são só a proporção (viewBox), para reservar o espaço.
 */
export type MediaSvg = { kind: "svg"; markup: string; width: number; height: number }

export type CaseMedia = MediaImage | MediaSvg

/** Imagem única dos casos que ainda não têm galeria (texto em item.image). */
export const CASE_IMAGES: Partial<Record<CaseCopy["slug"], MediaImage>> = {
  morada: { kind: "image", frame: "phone", src: moradaSaldo, width: 640, height: 858 },
  vell: {
    kind: "image",
    frame: "wide",
    src: vellSite,
    width: 1600,
    height: 900,
    mobile: { src: vellSiteMobile, width: 640, height: 1129 },
  },
}

/** Galeria de cada caso (texto em item.gallery.shots, mesma ordem). Quando existe, substitui item.image. */
export const CASE_GALLERIES: Partial<Record<CaseCopy["slug"], CaseMedia[]>> = {}
