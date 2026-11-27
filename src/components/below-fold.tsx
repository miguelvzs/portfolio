import { useEffect } from "react"
import { twMerge } from "tailwind-merge"
import { registerTwMerge } from "@/lib/utils"
import { registerFullI18n } from "@/lib/i18n"
import { FULL_MESSAGES } from "@/lib/messages"
import { buildContent } from "@/lib/content"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Cases } from "@/components/sections/cases"
import { Process } from "@/components/sections/process"
import { Projects } from "@/components/sections/projects"
import { Notes } from "@/components/sections/notes"
import { Credentials } from "@/components/sections/credentials"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

registerTwMerge(twMerge)
registerFullI18n(FULL_MESSAGES, buildContent)

export function BelowFoldFooter() {
  return <Footer />
}

// Tudo o que fica abaixo da capa. Vem num pacote separado para a primeira dobra pintar antes.
export default function BelowFold() {
  // Quem chega por /#notes (a volta dos artigos) só encontra a âncora depois que esta parte monta.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <About />
      <Experience />
      <Cases />
      <Process />
      <Projects />
      <Notes />
      <Credentials />
      <Contact />
    </>
  )
}
