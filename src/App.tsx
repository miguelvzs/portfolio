import { lazy, Suspense, useEffect, useState } from "react"
import { ThemeProvider } from "@/lib/theme"
import { LocaleProvider, useFirstFoldI18n } from "@/lib/i18n"
import { ScrollProgress } from "@/components/scroll-progress"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"

// O pacote abaixo da dobra só é pedido depois do primeiro quadro da capa, para não disputar
// banda nem CPU com a primeira pintura.
let belowFoldPromise: Promise<typeof import("@/components/below-fold")> | null = null
const loadBelowFold = () => (belowFoldPromise ??= import("@/components/below-fold"))
const BelowFold = lazy(loadBelowFold)
const BelowFoldFooter = lazy(() => loadBelowFold().then((m) => ({ default: m.BelowFoldFooter })))

function AppShell() {
  const { t } = useFirstFoldI18n()
  const [mountBelow, setMountBelow] = useState(false)

  // Build de captura (npm run generate:cn): o menu e a capa já montaram; o resto não entra na tabela.
  useEffect(() => {
    if (import.meta.env.VITE_CN_CAPTURE) {
      ;(window as unknown as { __cnStop?: boolean }).__cnStop = true
      return
    }
    const id = requestAnimationFrame(() => setMountBelow(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only rounded-md bg-brand px-4 py-3 text-base font-medium text-brand-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        {t.aria.skipToContent}
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <Hero />
        {/* Reserva uma tela de altura: o rodapé não aparece colado na capa e nada visível se desloca. */}
        {mountBelow ? (
          <Suspense fallback={<div aria-hidden="true" className="min-h-screen" />}>
            <BelowFold />
          </Suspense>
        ) : (
          <div aria-hidden="true" className="min-h-screen" />
        )}
      </main>

      {mountBelow && (
        <Suspense fallback={null}>
          <BelowFoldFooter />
        </Suspense>
      )}
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <AppShell />
      </LocaleProvider>
    </ThemeProvider>
  )
}
