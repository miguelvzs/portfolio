import { useEffect } from "react"
import { ThemeProvider } from "@/lib/theme"
import { LocaleProvider, useI18n } from "@/lib/i18n"
import { ScrollProgress } from "@/components/scroll-progress"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Cases } from "@/components/sections/cases"
import { Process } from "@/components/sections/process"
import { Credentials } from "@/components/sections/credentials"
import { Projects } from "@/components/sections/projects"
import { Notes } from "@/components/sections/notes"
import { Contact } from "@/components/sections/contact"

function AppShell() {
  const { t } = useI18n()

  // A home é montada no navegador: quando alguém chega por /#notes (a volta dos artigos),
  // a âncora ainda não existia na hora em que o navegador tentou rolar até ela.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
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
        <About />
        <Experience />
        <Cases />
        <Process />
        <Projects />
        <Notes />
        <Credentials />
        <Contact />
      </main>

      <Footer />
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
