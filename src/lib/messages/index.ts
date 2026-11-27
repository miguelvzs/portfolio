import type { Locale, Messages } from "@/lib/i18n-types"
import { pt } from "@/lib/messages/pt"
import { en } from "@/lib/messages/en"
import { es } from "@/lib/messages/es"

// Os três idiomas vão no pacote principal: carregar EN/ES sob demanda acrescentava uma ida e volta
// de rede antes da primeira pintura da capa (medido em carga fria, 9 Mbps / 170 ms / CPU 4x).
const MESSAGES: Record<Locale, Messages> = { pt, en, es }

export const loadMessages: Record<Locale, () => Promise<Messages>> = {
  pt: () => Promise.resolve(MESSAGES.pt),
  en: () => Promise.resolve(MESSAGES.en),
  es: () => Promise.resolve(MESSAGES.es),
}
