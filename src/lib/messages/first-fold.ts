import type { Locale } from "@/lib/i18n-types"

export const firstFoldPt = {
  meta: {
    title: "Miguel Vaz · Desenvolvedor Full Stack · AI Engineering",
    description:
      "Miguel Vaz, desenvolvedor full stack: Google Cloud, PostgreSQL e TypeScript, com IA aplicada a sistemas que vão para produção. Casos, projetos e contato.",
    ogDescription:
      "Desenvolvedor full stack. Levo sistemas à produção, com IA integrada onde ela resolve problema de verdade.",
    twitterDescription: "Desenvolvedor full stack · AI Engineering.",
    siteName: "Portfólio Miguel Vaz",
    jobTitle: "Desenvolvedor Full Stack",
    knowsAboutAi: "Inteligência Artificial",
  },
  aria: {
    skipToContent: "Pular para o conteúdo",
    mainNav: "Navegação principal",
    mobileNav: "Navegação móvel",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    themeLight: "Ativar tema claro",
    themeDark: "Ativar tema escuro",
    language: "Idioma",
    scrollToAbout: "Rolar para a seção sobre",
    flow: "Fluxo de {name}",
    mine: "decisão minha",
  },
  nav: {
    about: "Sobre",
    experience: "Experiência",
    cases: "Casos",
    projects: "Projetos",
    notes: "Notas",
    credentials: "Formação",
    contact: "Contato",
  },
  profile: {
    role: "Desenvolvedor Full Stack · AI Engineering",
  },
  hero: {
    subtitle:
      "Levo sistemas à produção de ponta a ponta: arquitetura, nuvem, segurança e deploy, com IA integrada onde ela resolve problema de verdade.",
    available: "Estou aberto a novos projetos.",
    contactCta: "Entrar em contato",
    projectsCta: "Ver projetos",
    cvCta: "Baixar CV",
    cvHref: "/cv/miguel-vaz-cv-pt.pdf",
  },
}

export type FirstFoldMessages = typeof firstFoldPt

export const firstFoldEn: FirstFoldMessages = {
  meta: {
    title: "Miguel Vaz · Full Stack Developer · AI Engineering",
    description:
      "Miguel Vaz, full stack developer: Google Cloud, PostgreSQL and TypeScript, with AI applied to systems that reach production. Cases, projects and contact.",
    ogDescription:
      "Full stack developer. I take systems to production, with AI built in where it solves a real problem.",
    twitterDescription: "Full stack developer · AI Engineering.",
    siteName: "Miguel Vaz Portfolio",
    jobTitle: "Full Stack Developer",
    knowsAboutAi: "Artificial Intelligence",
  },
  aria: {
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    language: "Language",
    scrollToAbout: "Scroll to the about section",
    flow: "Flow of {name}",
    mine: "my decision",
  },
  nav: {
    about: "About",
    experience: "Experience",
    cases: "Cases",
    projects: "Projects",
    notes: "Notes",
    credentials: "Education",
    contact: "Contact",
  },
  profile: {
    role: "Full Stack Developer · AI Engineering",
  },
  hero: {
    subtitle:
      "I take systems to production end to end: architecture, cloud, security and deploy, with AI built in where it solves a real problem.",
    available: "I'm open to new projects.",
    contactCta: "Get in touch",
    projectsCta: "See projects",
    cvCta: "Download CV",
    cvHref: "/cv/miguel-vaz-cv-en.pdf",
  },
}

export const firstFoldEs: FirstFoldMessages = {
  meta: {
    title: "Miguel Vaz · Desarrollador Full Stack · AI Engineering",
    description:
      "Miguel Vaz, desarrollador full stack: Google Cloud, PostgreSQL y TypeScript, con IA aplicada a sistemas que llegan a producción. Casos, proyectos y contacto.",
    ogDescription:
      "Desarrollador full stack. Llevo sistemas a producción, con IA integrada donde resuelve un problema real.",
    twitterDescription: "Desarrollador full stack · AI Engineering.",
    siteName: "Portafolio de Miguel Vaz",
    jobTitle: "Desarrollador Full Stack",
    knowsAboutAi: "Inteligencia Artificial",
  },
  aria: {
    skipToContent: "Saltar al contenido",
    mainNav: "Navegación principal",
    mobileNav: "Navegación móvil",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    themeLight: "Activar tema claro",
    themeDark: "Activar tema oscuro",
    language: "Idioma",
    scrollToAbout: "Ir a la sección sobre mí",
    flow: "Flujo de {name}",
    mine: "decisión mía",
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    cases: "Casos",
    projects: "Proyectos",
    notes: "Notas",
    credentials: "Formación",
    contact: "Contacto",
  },
  profile: {
    role: "Desarrollador Full Stack · AI Engineering",
  },
  hero: {
    subtitle:
      "Llevo sistemas a producción de extremo a extremo: arquitectura, nube, seguridad y deploy, con IA integrada donde resuelve un problema real.",
    available: "Estoy abierto a nuevos proyectos.",
    contactCta: "Escríbeme",
    projectsCta: "Ver proyectos",
    cvCta: "Descargar CV (en inglés)",
    cvHref: "/cv/miguel-vaz-cv-en.pdf",
  },
}

// Primeira dobra nos três idiomas no pacote principal (~4 KB no total):
// evita uma ida e volta de rede antes da capa em EN/ES e mantém ~82 KB do restante fora do bundle inicial.
export const FIRST_FOLD_MESSAGES: Record<Locale, FirstFoldMessages> = {
  pt: firstFoldPt,
  en: firstFoldEn,
  es: firstFoldEs,
}
