import type { Messages } from "@/lib/i18n-types"

// Español neutro. Mismo contenido y mismas fuentes que pt.ts; nada se agrega solo en este idioma.
// No hay CV en español: el botón descarga el CV en inglés, como en el sitio de octubre.
export const es: Messages = {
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
  about: {
    eyebrow: "Sobre mí",
    title: "Lo que hago hoy y de dónde vengo",
    paragraphs: [
      "Soy desarrollador full stack en Enviagora. Allí uso Google Cloud con Terraform en todos los proyectos y formo parte del equipo que construye EnviaMind, la plataforma única que reúne RR. HH., operación, control de acceso, finanzas y dirección.",
      "En IA, construyo flujos pensados para producción. Lo que extrae el modelo pasa por validación, un umbral de confianza o la aprobación de una persona antes de convertirse en una acción. No me ato a un solo proveedor (Claude, Gemini y GPT vía Vertex AI y OpenRouter), mido el costo de cada llamada y elijo el modelo por evaluación.",
      "Antes del software, pasé por la industria: técnico en Desarrollo de Sistemas por el SENAI, dibujo técnico mecánico, mantenimiento electromecánico y pasos por Panasonic, Hutchinson y el área de I+D de Soft Film. Hoy estudio Análisis y Desarrollo de Sistemas en el IFSP.",
      "Fuera del trabajo, tengo dos productos en beta: Morada, una app para inmigrantes que construí desde la aplicación hasta la puesta en producción, y Studoo, una app de estudio con IA hecha con el equipo Ponto e Vírgula, del que formo parte.",
    ],
    stackLabel: "Stack",
    stack:
      "TypeScript, Node.js, React, Next.js, Fastify, PostgreSQL, Prisma, Zod, Python, Google Cloud, Terraform, Docker, GitHub Actions, Vertex AI y AI SDK.",
  },
  experience: {
    moreLabel: "más detalles",
    eyebrow: "Experiencia",
    title: "Dónde ya puse manos a la obra",
    items: [
      {
        period: "actual",
        role: "Desarrollador Full Stack",
        org: "Enviagora",
        desc: "Construyo los sistemas internos de la empresa y los llevo a producción, desde la infraestructura hasta los flujos con IA.",
        highlights: [
          "Lideré la migración del Hub de RR. HH. a Google Cloud: ensayo general completo en QA, validación por conteo y checksum y un cutover de unos 45 minutos, con rollback listo.",
          "En el grabador de reuniones, un agente lee la transcripción cada 45 s y propone compromisos, cada uno anclado al fragmento del que salió. Solo se convierten en tareas de ClickUp después de que una persona los aprueba. Cambiar de modelo por benchmark bajó la tasa de error por palabra (WER) del 13,4 % al 7,6 %.",
          "En la admisión digital, la lectura de documentos usa el texto del PDF y recurre a modelos de visión solo cuando hace falta; los modelos se compararon a ciegas antes de elegir.",
        ],
        more: [
          "Plataforma en Google Cloud con Terraform: Cloud Run, Cloud SQL con IP privada, Secret Manager, Load Balancer y Cloud DNS. CI/CD en GitHub Actions con Workload Identity Federation, detección de secretos y deploy a producción solo con aprobación. Un monorepo con unos 20 sistemas importados con su historial.",
          "Datos en PostgreSQL por capas (raw, trusted y refined) en cada área, una clave universal de persona, RLS, RBAC calculado en el servidor y un outbox para las integraciones con ClickUp y ZapSign.",
          "Grabador de reuniones: una PWA local-first que sube el audio por partes, con confirmación de recepción y sin pérdida de audio; transcripción en streaming (Gemini Live) y una pasada final con diarización; un segundo modelo la revisa contra una base de conocimiento.",
          "Admisión digital: extracción por tipo de documento, normalización determinística y cruce de identidad, con OpenRouter como alternativa.",
          "Control de acceso: lectura de la placa del vehículo por visión (Claude en Vertex AI), con confianza mínima y confirmación humana.",
          "Auditorías 5S: app móvil con cámara y código QR, puntaje calculado en el servidor y antifraude.",
        ],
      },
      {
        role: "Asistente de I+D",
        org: "Soft Film",
        desc: "Investigación y desarrollo en un entorno industrial.",
      },
      {
        role: "Aprendiz",
        org: "Hutchinson y Panasonic",
        desc: "Mis primeros pasos en la industria, en tareas administrativas.",
      },
    ],
  },
  cases: {
    eyebrow: "Casos",
    title: "Sistemas que diseñé y construí",
    subtitle: "Cada caso cuenta el problema, la restricción, la decisión y dónde está hoy. Ningún dato de cliente.",
    arcLabels: {
      problema: "El problema",
      restricao: "La restricción",
      decisao: "La decisión",
      erro: "Lo que salió mal",
      fora: "Lo que quedó fuera",
      resultado: "Dónde está",
    },
    stepOf: "etapa {n} de {total}",
    flowHint: "Elige una etapa para ver qué ocurre en ella.",
    items: [
      {
        slug: "vell",
        title: "Vell, mi agencia de sitios web",
        intro:
          "Cada vista previa de sitio pasa por el mismo flujo, con un equipo de agentes de IA y cuatro puntos en los que decido yo. Nada sale 100 % automático.",
        flowLabel: "el flujo de una vista previa",
        flowStart: 1,
        flow: [
          { label: "Investigación y dossier", note: "La investigación arma el dossier del negocio. Precios, calificaciones, testimonios, teléfonos y horarios solo entran con fuente." },
          { label: "Objetivo y dirección", mine: true, note: "Apruebo el objetivo y la dirección antes de construir nada. Un rumbo equivocado aquí se repite en todas las etapas siguientes." },
          { label: "Construcción", note: "Un agente construye la vista previa siguiendo el único archivo de reglas que todos los agentes leen antes de empezar." },
          { label: "Borrador", mine: true, note: "Reviso el borrador antes del QA y de la revisión. Corregir el rumbo aquí cuesta menos que después." },
          { label: "QA automático", note: "Rechaza por sí solo lo que no cumpla texto de 16 px, áreas táctiles de 44 px, contraste AA y LCP por debajo de 2,5 s." },
          { label: "Revisión independiente", note: "Otro agente revisa, porque quien construye no revisa. Califica cada criterio y solo aprueba con todos en 8,5 o más." },
          { label: "Versión final", mine: true, note: "Apruebo la versión final. Cada rechazo mío se convierte en una línea nueva del archivo de reglas." },
          { label: "Publicación", note: "La vista previa se publica con noindex: queda fuera de los buscadores y la abre quien tiene el enlace." },
          { label: "Envío", mine: true, note: "Es el único paso que llega a alguien externo, y ninguna vista previa sale sin mi aprobación." },
        ],
        arc: [
          ["problema", "Hacer una vista previa de sitio a medida para cada negocio, lo bastante rápido para enviarla en el primer contacto y sin cara de plantilla."],
          ["restricao", "Nada sale sin mí: ninguna vista previa se publica ni le llega a nadie sin mi aprobación. Y nada se inventa: precios, calificaciones, testimonios, teléfonos y horarios, solo con fuente."],
          ["decisao", "Agentes con roles separados, porque quien construye no revisa. El revisor califica por criterio y solo aprueba con todos en 8,5 o más; el QA rechaza por sí solo lo que no cumpla texto de 16 px, áreas táctiles de 44 px, contraste AA y LCP por debajo de 2,5 s."],
          ["resultado", "12 vistas previas hasta ahora (12/11/2026). Las reglas están en un único archivo que todos los agentes leen antes de empezar, y cada rechazo mío se convierte en una línea nueva. Las vistas previas se publican con noindex, solo para quien tiene el enlace."],
        ],
        image: {
          alt: "Parte superior del sitio público de Vell, en portugués: el título \"sua presença, no ar, para pousadas.\" (tu presencia, en línea, para posadas), el botón \"ver as três versões\" (ver las tres versiones) y el precio desde R$ 1.497, en un solo pago.",
          caption: "La parte superior del sitio público de Vell, capturada el 27/11/2026. El sitio está en portugués.",
        },
        link: { href: "https://velldigital.vercel.app", label: "sitio de Vell" },
      },
      {
        slug: "morada",
        title: "Morada, una app para inmigrantes",
        intro:
          "En beta pública. Dinero, documentos y plazos para quien vive en un país nuevo. Producto propio: aplicación, API, base de datos y puesta en producción, en portugués, español e inglés.",
        flowLabel: "las capas de la app",
        flow: [
          { label: "App · Expo", note: "Una app nativa. En la v1 la elegí para los recordatorios de plazos y el uso con la app cerrada, y la versión web quedó fuera." },
          { label: "Caché · TanStack Query", note: "Guarda la última lectura: con mala conexión, la app muestra lo que ya había recibido." },
          { label: "Contrato · Zod", note: "El mismo esquema valida el formulario en la app y otra vez en la API." },
          { label: "API · Next.js", note: "El saldo, los totales y los estados se calculan solo aquí, para que la pantalla de inicio, las finanzas, el informe y el PDF siempre coincidan." },
          { label: "Base de datos · PostgreSQL", note: "La app nunca habla con la base de datos ni con un proveedor externo, y no guarda secretos: todo pasa por la API." },
        ],
        arc: [
          ["problema", "Quien acaba de llegar a un país nuevo usa el teléfono en la calle, muchas veces con una sola mano y con datos móviles limitados. Necesita saber cuánto ganó y gastó, quién todavía le debe y qué plazo de documento está por vencer."],
          ["restricao", "Privacidad y mala conexión. La app nunca habla con la base de datos ni con un proveedor externo y no guarda secretos; con mala conexión, muestra la última lectura. Y tres idiomas desde el primer día."],
          ["decisao", "Saldo, totales y estados se calculan solo en el servidor, para que la pantalla de inicio, las finanzas, el informe y el PDF siempre coincidan. El saldo muestra solo lo real: lo que está por cobrar o por pagar nunca entra en él. El mismo esquema Zod valida el formulario en la app y otra vez en la API."],
          ["fora", "Una versión web en la v1: para los recordatorios de plazos y el uso con la app cerrada, opté por la app nativa. El inicio de sesión solo con código por correo pasó a ser con contraseña, para entrar todos los días sin abrir el correo. Y el día de la contratación, el servidor de la UE estaba agotado: elegí Canadá y acepté unos 100 ms más por llamada."],
          ["resultado", "Beta pública abierta en getmorada.app/beta, con versión de prueba en TestFlight desde el 26/10/2026 y los primeros usuarios de prueba externos ya registrados. La API supera las 1.100 pruebas."],
        ],
        image: { alt: "Pantalla de inicio de Morada: saludo para Ana en Valencia, saldo de € 682,60 con el equivalente en reales y los botones Recibí y Gasté.", caption: "La pantalla de inicio de la app, con los datos ficticios de las capturas de la tienda. La app aparece en portugués." },
        link: { href: "https://getmorada.app/beta", label: "getmorada.app/beta" },
      },
      {
        slug: "studoo",
        title: "Studoo, una app de estudio con IA",
        intro:
          "En beta. Hecha con el equipo Ponto e Vírgula, del que formo parte.",
        arc: [
          ["problema", "Quien trabaja y estudia al mismo tiempo tiene ratos cortos, como 15 minutos en el autobús o en el almuerzo, y un examen que se acerca. Necesita ir a lo esencial y saber que entendió, no otro lugar más donde guardar PDF."],
          ["restricao", "La IA sugiere, pero no decide: nada de lo que genera entra al plan sin la aceptación explícita de la persona."],
          ["decisao", "La persona dice qué quiere aprender, y la IA propone un plan sobre su propio material: lecciones cortas, un ejercicio justo después, repaso espaciado y concentración."],
          ["resultado", "Ya está en beta, todavía sin enlace público."],
        ],
      },
      {
        slug: "quebra-gelo",
        title: "Quebra-Gelo, 1.er lugar en un hackathon de OpenAI",
        intro:
          "Hackathon OpenAI DevDay Exchange Community, en São Paulo, organizado por los OpenAI Codex Ambassadors. Hecho en pareja con Julio Akamine.",
        body:
          "Una mascota virtual multijugador en tiempo real, hecha en un día y en pareja. Mi rol: desarrollo, del producto al deploy.",
        arc: [
          ["decisao", "El momento en que decidimos que el juego podía tratarse del evento mismo, y no de una situación cualquiera. La regla quedó así: la mascota solo evoluciona cuando hablas de verdad con alguien ahí."],
          ["restricao", "Un día, en pareja. Entró lo esencial: multijugador en tiempo real por WebSocket, la mascota creada por IA multimodal con salida estructurada y una pantalla gigante en vivo para que la organización siguiera el evento."],
          ["resultado", "1.er lugar entre 25 equipos. Premio de OpenAI: US$ 1.000 en créditos de Codex para el equipo y 12 meses de ChatGPT Pro para cada integrante."],
        ],
        link: { href: "https://quebra-gelo.julioakamine.com", label: "abrir Quebra-Gelo" },
      },
    ],
  },
  process: {
    eyebrow: "Cómo trabajo",
    title: "Del requisito a producción, sin atajos",
    items: [
      {
        title: "Especificación antes del código",
        desc: "Cada entrega empieza con una especificación y una primera entrega parcial con criterios de aceptación. Las decisiones quedan registradas en ADRs, y lo que todavía no se decidió queda escrito como abierto, en lugar de convertirse en una suposición.",
      },
      {
        title: "Quien construye no revisa",
        desc: "Desarrollo con agentes (Claude Code, Cursor), y la revisión queda a cargo de otro. En Enviagora, cada PR pasa por Vitest, Playwright y revisión. En Vell, un agente revisor califica cada criterio y solo aprueba con todos en 8,5 o más.",
      },
      {
        title: "La salida de un modelo solo se convierte en acción con pruebas",
        desc: "Un esquema en Zod, el fragmento de origen, un umbral de confianza y la aprobación de una persona antes de cualquier efecto externo. El modelo se elige por benchmark: en el grabador de reuniones, la tasa de error de palabras bajó del 13,4 % al 7,6 %.",
      },
      {
        title: "Producción con camino de vuelta",
        desc: "Despliegue solo con aprobación y sin clave fija; migraciones con ensayo en QA, conteo y checksum y reversión lista. En Morada, el saldo y los totales se calculan solo en el servidor, y la app no guarda secretos.",
      },
    ],
    explorer: {
      title: "Explora el método por tipo de entrega",
      intro:
        "Elige lo que hay que hacer. El método indica la secuencia más corta de skills (instrucciones reutilizables que sigo junto con los agentes), la prueba para avanzar y lo que frena el traspaso.",
      tabsLabel: "Tipos de entrega",
      sequence: "Secuencia mínima",
      proof: "Prueba para avanzar",
      blocks: "Lo que frena el traspaso",
      where: "Dónde aparece",
      skills: {
        "especificar-e-planejar": "contratos y una primera entrega parcial con aceptación",
        "refatorar-frontend": "base comparable e invariantes",
        "desenhar-jornadas": "acciones preservadas y un flujo que se puede probar",
        "validar-e-versionar": "dos pasadas y un veredicto con evidencia",
        "seguranca-e-integracoes": "límites de acceso y casos de rechazo",
        "implantar-e-pilotar": "entorno, autorización y camino de vuelta",
        "coordenar-agentes": "roles, límites y registro para retomar el trabajo",
      },
      scenarios: [
        {
          id: "frontend",
          tab: "Cambiar un frontend que ya existe",
          skills: ["refatorar-frontend", "validar-e-versionar"],
          proof:
            "Una base comparable y las invariantes definidas antes de tocar nada. Después, una auditoría responsiva que compara el antes y el después, con hallazgos reproducidos y un veredicto.",
          blocks:
            "Una ruta o acción contratada que se rompe, contenido inaccesible, contraste por debajo de lo acordado o una verificación exigida que falló.",
          where: [
            { text: "Este portafolio: cada cambio se compara con la versión de octubre, en los mismos anchos de pantalla.", label: "leer en el artículo del método", href: "/artigos/metodo-miguel/es/" },
            { text: "Vell: el QA rechaza por sí solo lo que no cumple 16 px, 44 px, contraste AA y LCP.", label: "ver el caso de Vell", href: "#vell" },
          ],
        },
        {
          id: "feature",
          tab: "Funcionalidad nueva o integración con riesgo",
          skills: ["especificar-e-planejar", "seguranca-e-integracoes", "desenhar-jornadas"],
          proof:
            "El contrato de la primera entrega parcial con una aceptación clara, los límites de acceso mapeados y los casos de rechazo probados, sin perder ninguna acción del recorrido.",
          blocks:
            "Un desarrollo que depende de una decisión abierta, un campo expuesto a un rol indebido, un efecto externo sin autorización o una sugerencia no confirmada guardada como un hecho.",
          where: [
            { text: "EnviaMind: RBAC calculado en el servidor, RLS y outbox para ClickUp y ZapSign; en el grabador, la tarea solo se crea después de la aprobación.", label: "leer sobre IA con pruebas", href: "/artigos/ia-em-producao-com-prova/es/" },
            { text: "Morada: el saldo se calcula solo en el servidor, el mismo esquema Zod valida en la app y en la API, y la app no guarda secretos.", label: "ver el caso de Morada", href: "#morada" },
          ],
        },
        {
          id: "agents",
          tab: "Varios agentes en paralelo",
          skills: ["coordenar-agentes", "validar-e-versionar"],
          proof:
            "Roles y responsabilidades separados, una revisión independiente hecha por otro modelo y un registro para retomar el trabajo con la versión, las verificaciones, los bloqueos y el próximo paso.",
          blocks:
            "Dos frentes que escriben en el mismo archivo sin responsable, una acción externa asignada sin autoridad o una revisión sin versión definida.",
          where: [
            { text: "Vell: agentes con roles separados, quien construye no revisa y hay cuatro puntos en los que decido yo.", label: "ver el caso de Vell", href: "#vell" },
            { text: "Este portafolio: un agente construye, otro de otra familia de modelos revisa, y cada entrega cierra con un registro para retomar el trabajo.", label: "leer en el artículo del método", href: "/artigos/metodo-miguel/es/" },
          ],
        },
        {
          id: "release",
          tab: "Salir a producción o abrir un piloto",
          skills: ["implantar-e-pilotar", "validar-e-versionar"],
          proof:
            "Un ensayo en un entorno de pruebas o QA, la autorización para promover, la verificación de la versión que realmente se sirve y la reversión lista.",
          blocks:
            "Una promoción sin autorización, una versión servida distinta de la verificada, una ruta esencial rota o un cambio que puede perder datos sin camino de recuperación.",
          where: [
            { text: "Hub de RR. HH.: ensayo completo en QA, conteo y checksum y un corte de unos 45 minutos con la reversión lista.", label: "leer el artículo de la migración", href: "/artigos/migracao-cloud-run/es/" },
            { text: "Morada: beta pública con versión de prueba en TestFlight desde el 26/10/2026 y los primeros usuarios de prueba externos.", label: "ver el caso de Morada", href: "#morada" },
          ],
        },
      ],
    },
    methodLink: { label: "leer el artículo completo sobre las 9 skills", href: "/artigos/metodo-miguel/es/" },
  },
  projects: {
    eyebrow: "Proyectos",
    title: "Lo que he estado construyendo",
    productsHeading: "Productos",
    productsLead: "Morada y Studoo ya están en beta.",
    aiHeading: "IA y automatización",
    openSite: "abrir sitio",
    viewRepo: "ver repositorio",
    tryDemo: "probar aquí abajo",
    noLink: "sin enlace público",
    products: {
      morada: {
        description:
          "En beta pública, con versión de prueba en TestFlight desde el 26/10/2026. Dinero, documentos y plazos para quien vive en un país nuevo, en portugués, español e inglés.",
        role: "Producto propio: aplicación, API, base de datos y puesta en producción.",
      },
      studoo: {
        description:
          "En beta. Una app de estudio con IA para quien tiene poco tiempo: un plan sobre el propio material, lecciones cortas, ejercicios, repaso espaciado y concentración. Nada de lo que genera la IA entra al plan sin la aceptación de la persona.",
        role: "Hecho con el equipo Ponto e Vírgula, del que formo parte.",
      },
      vellfinancing: {
        description:
          "Control de finanzas personales: movimientos, presupuesto, metas, inversiones e importación de extractos bancarios OFX/CSV.",
        role: "Desarrollo completo, desde cero.",
      },
    },
    olderHeading: "Proyectos anteriores (web)",
    showOlder: "ver proyectos anteriores",
    older: {
      cortex: {
        description:
          "Panel administrativo para que un servicio de catering gestione el día a día: pedidos, eventos y control de la operación en un solo lugar.",
        role: "Desarrollo front-end e integración de los flujos operativos.",
      },
      modus: {
        description: "Sistema de gestión de mantenimiento: órdenes de trabajo, activos y equipos operativos reunidos en un solo lugar.",
        role: "Desarrollo front-end y modelado de los flujos de mantenimiento.",
      },
      elos: {
        description:
          "Sistema de gestión con registro de usuarios, direcciones y establecimientos, mapa interactivo con Leaflet y búsqueda de código postal con la API ViaCEP. Datos en LocalStorage.",
        role: "Desarrollo front-end completo, desde cero.",
      },
    },
    ai: {
      "validador-registros-tabulares": {
        description:
          "Una API que recibe hoja de cálculos de pedidos y valida cada registro con reglas de negocio, señalando el campo inconsistente. Un agente relee solo los pedidos rechazados y devuelve campos estructurados en JSON para recuperar lo que se puede deducir.",
        role: "Back-end, agente de IA y servidor MCP.",
        highlights: [
          "5 de 10 pedidos rechazados recuperados por el agente, en el lote de ejemplo",
          "procesamiento en menos de 1 s",
          "13 verificaciones de extremo a extremo, incluido el MCP por JSON-RPC",
        ],
        diagramSteps: [
          "Hoja de cálculo de pedidos",
          "API (FastAPI)",
          "Reglas de negocio",
          "Agente relee los rechazados",
          "Registros recuperados",
        ],
      },
      "pipeline-tendencia-conteudo": {
        description:
          "Un pipeline que recibe datos de APIs externas, los filtra, los clasifica con un agente de LLM y ejecuta el flujo completo sin intervención humana.",
        role: "Pipeline, integración con el agente y deploy.",
        highlights: ["publicado en un contenedor en Fly.io"],
        diagramSteps: ["Señal externa (API)", "Ingesta", "Agente clasifica", "Flujo ejecutado", "Publicación"],
      },
    },
  },
  demo: {
    eyebrow: "Funciona en esta página",
    title: "Validador de pedidos con agente de IA",
    intro:
      "Edita la hoja de cálculo de ejemplo (datos ficticios), valídala con las reglas de negocio y pídele a la IA que recupere lo que pueda. Las reglas corren en tu navegador; solo los pedidos rechazados van al modelo.",
    editLabel: "Hoja de cálculo (CSV)",
    validate: "Validar",
    recover: "Recuperar con IA",
    recovering: "Recuperando…",
    reset: "Restaurar ejemplo",
    valid: "válidos",
    rejected: "rechazados",
    recovered: "recuperados por la IA",
    order: "Pedido",
    reasonsCol: "Motivos",
    corrections: "Correcciones aplicadas",
    noCorrections: "La IA no encontró una corrección segura para los pedidos restantes.",
    aiNote:
      "La IA solo corrige lo que se puede deducir de los demás campos del pedido. Cliente, SKU, ID y plazo nunca se inventan.",
    unavailable: "La recuperación con IA está desactivada en este sitio por ahora. La validación con reglas sigue funcionando.",
    rateLimited: "Se alcanzó el límite de uso. Vuelve a intentarlo en unos minutos.",
    error: "No fue posible comunicarse con la IA ahora.",
    reasons: {
      id_empty: "ID vacío",
      id_dup: "ID duplicado: {value}",
      client_empty: "cliente vacío",
      email: "correo inválido",
      qty: "cantidad inválida",
      unit: "precio unitario inválido",
      total: "el total no coincide",
      deadline: "plazo vencido o inválido",
      product_empty: "producto vacío",
      sku_empty: "SKU vacío",
    },
  },
  notes: {
    eyebrow: "Notas",
    title: "Lo que escribo sobre el trabajo",
    read: "leer el artículo",
    items: [
      {
        title: "Cómo migré el Hub de RR. HH. a Google Cloud",
        summary:
          "Terraform, Cloud SQL con IP privada y despliegues sin clave fija. En el corte, un ensayo completo en QA, conteo y checksum y unos 45 minutos con la reversión lista. Y lo que ese protocolo no prueba.",
        href: "/artigos/migracao-cloud-run/es/",
      },
      {
        title: "IA en producción con pruebas: anclas, benchmarks y puntos de aprobación humana",
        summary:
          "Cómo la salida de un modelo solo se convierte en acción con pruebas: un contrato en Zod, el fragmento de origen y la aprobación humana en el grabador de reuniones, el benchmark que bajó la tasa de error de palabras del 13,4 % al 7,6 % y la regla de Vell de que quien construye no revisa.",
        href: "/artigos/ia-em-producao-com-prova/es/",
      },
      {
        title: "Método Miguel: 9 skills reutilizables entre EnviaMind, Vell y Morada",
        summary:
          "Cómo elijo la menor combinación útil de métodos para cada entrega, exijo pruebas para pasar de fase y separo lo observado de lo inferido o decidido, con ejemplos públicos de los tres proyectos.",
        href: "/artigos/metodo-miguel/es/",
      },
    ],
  },
  credentials: {
    eyebrow: "Formación",
    title: "Formación y premios",
    educationHeading: "Formación",
    awardsHeading: "Premios",
    education: [
      { title: "Análisis y Desarrollo de Sistemas", org: "IFSP · en curso" },
      { title: "Técnico en Desarrollo de Sistemas", org: "SENAI" },
      { title: "Dibujo técnico mecánico y mantenimiento electromecánico", org: "base industrial" },
    ],
    awards: [
      {
        year: "2026",
        title: "1.er lugar en el Hackathon OpenAI DevDay Exchange Community (São Paulo)",
        desc: "Entre 25 equipos, con Quebra-Gelo, hecho en pareja en un día.",
      },
      {
        year: "2026",
        title: "Embajador SAGA SENAI, Proyectos de Innovación",
        desc: "Único alumno seleccionado por desempeño para representar a la institución, presentar proyectos y orientar a otros alumnos.",
      },
      {
        title: "Olimpiada Brasileña de Astronomía y Astronáutica",
        desc: "Una medalla de oro y una de plata.",
      },
    ],
  },
  contact: {
    eyebrow: "Contacto",
    title: "¿Tienes un sistema que llevar a producción?",
    body: "¿O un flujo de IA que necesita control antes de convertirse en una acción? Escríbeme por correo o por LinkedIn.",
  },
  footer: {
    source: "código fuente",
  },
}
