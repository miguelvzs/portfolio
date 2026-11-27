import type { Locale, Messages } from "@/lib/i18n-types"
import { pt } from "@/lib/messages/pt"
import { en } from "@/lib/messages/en"
import { es } from "@/lib/messages/es"

// Mensagens completas carregadas junto com o pacote below-fold (depois da primeira pintura da capa).
export const FULL_MESSAGES: Record<Locale, Messages> = { pt, en, es }
