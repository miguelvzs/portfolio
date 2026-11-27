import { clsx, type ClassValue } from "clsx"
import { FIRST_FOLD_CLASSES } from "@/lib/cn-primeira-dobra"

type MergeFn = (input: string) => string
let mergeFn: MergeFn | null = null

// tailwind-merge só entra nos pacotes carregados sob demanda (below-fold e mobile-menu).
// Na primeira dobra, todas as combinações vêm prontas da tabela gerada pelo próprio tailwind-merge (npm run generate:cn).
export function registerTwMerge(fn: MergeFn) {
  mergeFn = fn
}

export function cn(...inputs: ClassValue[]) {
  const joined = clsx(inputs)
  const ready = FIRST_FOLD_CLASSES[joined]
  if (ready !== undefined) return ready
  if (import.meta.env.VITE_CN_CAPTURE) captureFirstFold(joined)
  return mergeFn ? mergeFn(joined) : joined
}

// Só existe no build de captura (VITE_CN_CAPTURE=1): guarda o que o menu e a capa pedem ao cn.
function captureFirstFold(joined: string) {
  const w = window as unknown as { __cnStop?: boolean; __cnInputs?: string[] }
  if (w.__cnStop) return
  ;(w.__cnInputs ??= []).push(joined)
}
