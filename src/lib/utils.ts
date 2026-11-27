import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { FIRST_FOLD_CLASSES } from "@/lib/cn-primeira-dobra"

// A primeira chamada ao tailwind-merge monta a configuração dele, e isso custava de 100 a 400 ms no
// celular emulado (CPU 4x) antes da primeira pintura. As classes do menu e da capa vêm prontas de
// uma tabela gerada pelo próprio tailwind-merge (npm run generate:cn); o resultado é o mesmo.
// Qualquer combinação fora da tabela segue para o tailwind-merge normalmente.
export function cn(...inputs: ClassValue[]) {
  const joined = clsx(inputs)
  const ready = FIRST_FOLD_CLASSES[joined]
  if (ready !== undefined) return ready
  if (import.meta.env.VITE_CN_CAPTURE) captureFirstFold(joined)
  return twMerge(joined)
}

// Só existe no build de captura (VITE_CN_CAPTURE=1): guarda o que o menu e a capa pedem ao cn.
function captureFirstFold(joined: string) {
  const w = window as unknown as { __cnStop?: boolean; __cnInputs?: string[] }
  if (w.__cnStop) return
  ;(w.__cnInputs ??= []).push(joined)
}
