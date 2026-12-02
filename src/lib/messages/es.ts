import type { Messages } from "@/lib/i18n-types"
import { firstFoldEs } from "@/lib/messages/first-fold"

// Español neutro. Mismo contenido y mismas fuentes que pt.ts; nada se agrega solo en este idioma.
// No hay CV en español: el botón descarga el CV en inglés, como en el sitio de octubre.
export const es: Messages = {
  ...firstFoldEs,
  about: {
    eyebrow: "Sobre mí",
    title: "Lo que hago hoy y de dónde vengo",
    paragraphs: [
      "Soy desarrollador full stack en Enviagora. Allí uso Google Cloud con Terraform en todos los proyectos y formo parte del equipo que construye EnviaMind, la plataforma única que reúne RR. HH., operación, control de acceso, finanzas y dirección.",
      "En IA, construyo flujos pensados para producción. Lo que extrae el modelo pasa por validación, un umbral de confianza o la aprobación de una persona antes de convertirse en una acción. No me ato a un solo proveedor (Claude, Gemini y GPT vía Vertex AI y OpenRouter), mido el costo de cada llamada y elijo el modelo por evaluación.",
      "Soy de Extrema, en Minas Gerais, Brasil. Antes del software pasé por la industria: técnico en Desarrollo de Sistemas por el SENAI, dibujo técnico mecánico, mantenimiento electromecánico y pasos por Panasonic, Hutchinson e I+D en Soft Film. Hoy estudio Análisis y Desarrollo de Sistemas en el IFSP.",
      "Fuera del trabajo, tengo dos productos en beta: Morada, una app para inmigrantes que construí de la app a la puesta en producción, y Studoo, una app de estudio con IA hecha con el equipo Ponto e Vírgula, del que formo parte. También desarrollo para el CRIE, la APAE de Extrema, que atiende a personas con discapacidad: el sitio de la institución y, en un proyecto de extensión del IFSP, un sistema de gestión de las demandas del equipo.",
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
    subtitle: "Cada caso cuenta el problema, lo que hice, las decisiones técnicas y dónde está hoy. Ningún dato de cliente.",
    arcLabels: {
      problema: "El problema",
      fiz: "Lo que hice",
      fizemos: "Lo que hicimos",
      decisoes: "Las decisiones técnicas",
      restricao: "La restricción",
      decisao: "La decisión",
      erro: "Lo que salió mal",
      fora: "Lo que quedó fuera",
      resultado: "Resultado y dónde está",
    },
    stepOf: "etapa {n} de {total}",
    flowHint: "Elige una etapa para ver qué ocurre en ella.",
    items: [
      {
        slug: "vell",
        title: "Vell, mi agencia de sitios web",
        intro: "Cada vista previa de sitio pasa por el mismo flujo, con un equipo de agentes de IA y cuatro puntos en los que decido yo. Nada sale 100 % automático.",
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
          { label: "Publicación", note: "Cada vista previa se comparte por enlace y usa noindex para no aparecer en los resultados de búsqueda." },
          { label: "Envío", mine: true, note: "Es el único paso que llega a alguien externo, y ninguna vista previa sale sin mi aprobación." },
        ],
        arc: [
          ["problema", "Hacer una vista previa de sitio a medida para cada negocio, lo bastante rápido para enviarla en el primer contacto y sin cara de plantilla. En el sitio de Vell, el cliente ve las tres versiones antes de pagar."],
          ["fiz", "Armé el flujo de punta a punta: investigación del negocio, construcción de la vista previa, QA, revisión, publicación y envío, cada etapa con un agente de rol propio. Escribo las reglas que todos los agentes leen y decido en cuatro puntos: objetivo y dirección, borrador, versión final y envío."],
          ["decisoes", "Agentes con roles separados, porque quien construye no revisa. El revisor califica por criterio y solo aprueba con todos en 8,5 o más. El QA rechaza por sí solo lo que no cumpla texto de 16 px, áreas táctiles de 44 px, contraste AA y LCP por debajo de 2,5 s. Nada sale sin mí: ninguna vista previa se publica ni le llega a nadie sin mi aprobación. Y nada se inventa: precios, calificaciones, testimonios, teléfonos y horarios solo entran con fuente."],
          ["resultado", "12 vistas previas hasta ahora (12/11/2026). Las reglas están en un único archivo que todos los agentes leen antes de empezar, y cada rechazo mío se convierte en una línea nueva. Cada vista previa se comparte por enlace y usa noindex para no aparecer en los resultados de búsqueda. El sitio público está en velldigital.com.br."],
        ],
        gallery: {
          label: "Pantallas del sitio de Vell",
          shots: [
            {
              tab: "Parte superior",
              alt: "Parte superior del sitio público de Vell, en portugués: el título \"sua presença, no ar, para pousadas.\" (tu presencia, en línea, para posadas), el botón \"ver as três versões\" (ver las tres versiones) y el precio desde R$ 1.497, en un solo pago.",
              caption: "La parte superior del sitio público de Vell, con la promesa y el precio de partida. El sitio está en portugués.",
            },
            {
              tab: "Las tres versiones",
              alt: "Sección de las tres versiones del sitio de Vell, en portugués: nicho por R$ 1.497, intermedia por R$ 2.697 y máxima por R$ 3.997, cada una en un solo pago y con plazo de entrega, junto a la vista previa de la versión nicho en un emprendimiento ficticio, Ourela, creado por la propia Vell.",
              caption: "Las tres versiones con precio y plazo, junto a la vista previa de un emprendimiento inmobiliario ficticio creado por Vell.",
            },
            {
              tab: "Cómo funciona",
              alt: "Sección Cómo funciona del sitio de Vell, en portugués: el título \"você vê o seu site pronto antes de pagar.\" (ves tu sitio terminado antes de pagar) y cinco etapas, conversación, investigación, tres versiones, revisión y publicación, con la nota de que quien hace el sitio es Miguel Vaz y que nada se publica sin la aprobación del cliente.",
              caption: "El proceso en cinco etapas, de la conversación al sitio publicado: el cliente ve el sitio terminado antes de pagar.",
            },
          ],
        },
        links: [
          {
            href: "https://velldigital.com.br",
            label: "sitio de Vell",
          },
        ],
      },
      {
        slug: "morada",
        title: "Morada, una app para inmigrantes",
        intro: "En beta pública. Dinero, documentos y plazos para quien vive en un país nuevo. Producto propio: aplicación, API, base de datos y puesta en producción, en portugués, español e inglés.",
        flowLabel: "las capas de la app",
        flow: [
          { label: "App · Expo", note: "Una app nativa. En la v1 la elegí para los recordatorios de plazos y el uso con la app cerrada, y la versión web quedó fuera." },
          { label: "Caché · TanStack Query", note: "Guarda la última lectura: con mala conexión, la app muestra lo que ya había recibido." },
          { label: "Contrato · Zod", note: "El mismo esquema valida el formulario en la app y otra vez en la API." },
          { label: "API · Next.js", note: "El saldo, los totales y los estados se calculan solo aquí, para que la pantalla de inicio, las finanzas, el informe y el PDF siempre coincidan." },
          { label: "Base de datos · PostgreSQL", note: "La app accede a la base de datos solo a través de la API y no guarda secretos de la base de datos en el dispositivo." },
        ],
        arc: [
          ["problema", "Quien acaba de llegar a un país nuevo usa el teléfono en la calle, muchas veces con una sola mano y con datos móviles limitados. Necesita saber cuánto ganó y gastó, quién todavía le debe y qué plazo de documento está por vencer."],
          ["fiz", "Construí Morada de la app a la puesta en producción: la app nativa en Expo, la API en Next.js, la base de datos en PostgreSQL y los tres idiomas. La app registra lo que entra y lo que sale, separa lo que es real de lo que está por cobrar o por pagar, y guarda un Recorrido de documentos con el próximo paso, el plazo y lo que suelen pedir en cada trámite. El lanzamiento está planeado para España, Portugal, Irlanda y Estados Unidos, y el contenido de cada país viene de archivos configurables, no del código de la interfaz."],
          ["decisoes", "Saldo, totales y estados se calculan solo en el servidor, para que la pantalla de inicio, las finanzas, el informe y el PDF siempre coincidan. El saldo muestra solo lo real: lo que está por cobrar o por pagar nunca entra en él. El mismo esquema Zod valida el formulario en la app y otra vez en la API. La app accede a PostgreSQL solo a través de la API, sin guardar secretos de la base de datos en el dispositivo; con mala conexión, muestra la última lectura. Una etapa del Recorrido sin fuente oficial y sin fecha de verificación no se publica, y ninguna dice \"obligatorio\". La política de privacidad y los términos de uso existen en portugués, español e inglés, y una prueba automatizada bloquea cualquier diferencia de ítems entre las tres versiones; si hay divergencia, vale el portugués."],
          ["fora", "Una versión web en la v1: para los recordatorios de plazos y el uso con la app cerrada, opté por la app nativa. El inicio de sesión solo con código por correo pasó a ser con contraseña, para entrar todos los días sin abrir el correo. Y el día de la contratación, el servidor de la UE estaba agotado: elegí Canadá y acepté unos 100 ms más por llamada."],
          ["resultado", "Beta pública abierta en getmorada.app/beta, con versión de prueba en TestFlight desde el 26/10/2026 y los primeros usuarios de prueba externos ya registrados. La API supera las 1.100 pruebas. El sitio del producto está en getmorada.app."],
        ],
        gallery: {
          label: "Pantallas de la app Morada, con datos ficticios",
          shots: [
            {
              tab: "Saldo real",
              alt: "Pantalla de inicio de Morada: saludo para Ana en Valencia, saldo de € 682,60 con el equivalente de R$ 4.330,07 y la cotización usada, los botones Recibí y Gasté y un campo para escribir un movimiento, como \"recebi 80 da Maria\" (recibí 80 de Maria).",
              caption: "El saldo en euros con el equivalente en reales y la cotización usada. Lo que está por cobrar o por pagar no entra en él.",
            },
            {
              tab: "Recorrido",
              alt: "Pantalla Mi Recorrido de Morada para España: avance de 3 de 22 etapas (13 %), en tres fases, Llegar, Establecerse y Quedarse, y la tarjeta del próximo paso, el NIE, en 6 días, con la lista de lo que suelen pedir: pasaporte vigente y copia, formulario EX-15 y pago de la tasa.",
              caption: "El Recorrido del NIE en España: 3 de 22 etapas, el próximo paso con su plazo y lo que suelen pedir.",
            },
            {
              tab: "Finanzas",
              alt: "Pantalla Finanzas de Morada en octubre de 2026: sobraron € 107,60, entraron € 625,00 y salieron € 517,40, con la variación respecto de septiembre y un gráfico de barras con el resultado de mayo a octubre.",
              caption: "El resumen de octubre: cuánto sobró, qué entró, qué salió y el resultado mes a mes. Datos ficticios; la app aparece en portugués.",
            },
          ],
        },
        links: [
          {
            href: "https://getmorada.app",
            label: "sitio de Morada",
          },
          {
            href: "https://getmorada.app/beta",
            label: "beta pública",
          },
        ],
      },
      {
        slug: "studoo",
        title: "Studoo, una app de estudio con IA",
        intro: "En beta en la web, Android e iPhone. Hecha con el equipo Ponto e Vírgula, junto con Julio Akamine, para el Hack Brasil 2026, en la categoría Acceso a la educación.",
        flowLabel: "el camino de una lección",
        flow: [
          {
            label: "Material o tema",
            note: "Foto del cuaderno, PDF, DOCX, CSV o solo un tema. El recorrido se arma en pantalla, lección por lección, y se puede cancelar sin guardar nada.",
          },
          {
            label: "Recorrido con cita de página",
            note: "Cada lección hecha a partir del material muestra el fragmento literal y la página de origen. El servidor busca el fragmento en la página y avisa cuando no lo encuentra.",
          },
          {
            label: "Puente de 3 pasos ante el error",
            note: "La IA encuentra dónde se desvió el razonamiento y arma tres pasos: otro camino, un ejemplo nuevo y un desafío. Después, el estudiante vuelve al ejercicio.",
          },
          {
            label: "Enséñale a Stu",
            note: "Por texto, por una grabación de hasta 60 segundos o en una conversación de voz. Los comentarios llegan en cuatro partes: qué tuvo sentido, qué repasar, una pregunta para llevar la idea más lejos y el próximo paso.",
          },
        ],
        arc: [
          ["problema", "Quien estudia por su cuenta, sobre todo desde el teléfono, encuentra videos y PDF de sobra, pero se queda sin saber cómo seguir al practicar. La clave de respuestas dice que se equivocó y no dice dónde se desvió el razonamiento. Lo que tiene a mano es el cuaderno, el libro de texto y el teléfono. En Brasil, el 87 % de los usuarios de internet de las clases D y E se conecta solo desde el teléfono (TIC Domicílios 2025), y solo el 5,2 % de los estudiantes del último año de la secundaria pública aprende lo esperado en matemática (Saeb 2023)."],
          ["fizemos", "El estudiante escribe un tema o envía la foto del cuaderno, un PDF, un DOCX o un CSV, y recibe un recorrido de lecciones cortas con ejercicios. Cada lección hecha a partir del material muestra el fragmento literal y la página de donde salió. Cuando se equivoca, la IA localiza dónde se desvió el razonamiento y arma un Puente de 3 pasos: otro camino para entender la idea, un ejemplo nuevo y un desafío. Después vuelve al ejercicio. Al final de la lección, le explica a Stu lo que entendió, por texto o por voz, y recibe comentarios en cuatro partes: qué tuvo sentido, qué repasar, una pregunta para llevar la idea más lejos y el próximo paso."],
          ["decisoes", "La IA sugiere, pero no decide: nada de lo que genera entra sin control explícito de la persona. El servidor busca la cita en la página indicada; si no la encuentra, muestra la página y avisa que no ubicó el fragmento. La IA queda detrás de una única frontera en el servidor, con salida estructurada y filtro de seguridad, y el texto del estudiante se trata como dato, nunca como instrucción. La web y la app comparten un mismo contrato, y el progreso queda en el servidor para que la misma cuenta siga en las tres plataformas. El archivo enviado no se guarda, y el texto leído vence a las 24 horas."],
          ["fora", "La app todavía está fuera de las tiendas: en Android se instala por APK, y en iPhone, por TestFlight. La cita prueba que el fragmento existe en el material, no que la explicación de la IA sea correcta."],
          ["resultado", "En beta en la web, Android (7 o más nuevo) e iPhone. Es gratis, en portugués y se abre sin registro. El CI ejecuta 1.587 pruebas automatizadas, sin fallas (ejecución del 29/11/2026, commit cfe19cf). En una medición en producción el 30/11/2026, 21 de 22 lecciones generadas a partir de materiales enviados citaron un fragmento que el servidor ubicó en la página indicada. La muestra es pequeña: 6 materiales en DOCX, escritos por nosotros, en una sola ejecución. El código, la demo y un video de 3 minutos son públicos."],
        ],
        gallery: {
          label: "Pantallas de Studoo en la web",
          shots: [
            {
              tab: "Mapa del recorrido",
              alt: "Mapa del recorrido de Studoo en la web, en portugués: un camino curvo de lecciones numeradas, con la lección 1 completada, el contador 1 de 6 lecciones y la tarjeta de la lección 2 con el botón Começar (Empezar).",
              caption: "El mapa del recorrido: lecciones en secuencia, progreso guardado y la próxima lección lista para empezar.",
            },
            {
              tab: "Puente de 3 pasos",
              alt: "Pantalla de refuerzo de Studoo, en portugués, \"Outro jeito de entender\" (Otra forma de entender): tras una respuesta equivocada en un ejercicio de dibujo en perspectiva, el puente de tres pasos entre \"Onde travou\" (Dónde surgió la dificultad) y \"Exercício\" (Ejercicio), con el paso 1, \"Outro caminho\" (Otro camino), y el botón \"Ver exemplo\" (Ver ejemplo).",
              caption: "El puente después de un error: tres pasos por otro camino y la vuelta al ejercicio.",
            },
            {
              tab: "Enséñale a Stu",
              alt: "Pantalla Enséñale a Stu de Studoo, en portugués: los comentarios en cuatro tarjetas, \"O que fez sentido\" (Qué tuvo sentido) con tres aciertos marcados, \"O que revisar\" (Qué repasar), \"Leve a ideia adiante\" (Lleva la idea más lejos) y \"Próximo passo\" (Próximo paso), y el botón \"Ir para a prática\" (Ir a la práctica).",
              caption: "Los comentarios de Enséñale a Stu en cuatro partes: qué tuvo sentido, qué repasar, una idea para llevar más lejos y el próximo paso.",
            },
          ],
        },
        links: [
          {
            href: "https://hellostudoo.com.br",
            label: "sitio de Studoo",
          },
          {
            href: "https://app.hellostudoo.com.br",
            label: "demo sin cuenta",
          },
          {
            href: "https://github.com/team-ponto-virgula/studoo-hack-brasil",
            label: "código en GitHub",
          },
          {
            href: "https://youtu.be/lGHuugtIjQU",
            label: "video de 3 min",
          },
        ],
      },
      {
        slug: "quebra-gelo",
        title: "Quebra-Gelo, 1.er lugar en un hackathon de OpenAI",
        intro: "Hackathon OpenAI DevDay Exchange Community, en São Paulo, organizado por los OpenAI Codex Ambassadors. Hecho en pareja con Julio Akamine.",
        flowLabel: "el ciclo del juego",
        flow: [
          {
            label: "Mascota en 5 pantallas",
            note: "La mascota se arma en cinco pantallas breves: especie, accesorio, área, qué busca la persona y en qué puede ayudar. Sin foto y sin registro largo.",
          },
          {
            label: "Encuentro real (QR / código)",
            note: "La misión pide a alguien de verdad. La otra persona escanea el QR o escribe el código de 4 letras de tu mascota, y el encuentro vale para los dos.",
          },
          {
            label: "Avance en el servidor",
            note: "El servidor registra el encuentro para los dos jugadores y guarda el avance capítulo por capítulo.",
          },
          {
            label: "Pantalla gigante del evento en vivo",
            note: "La organización sigue en una pantalla gigante cuántas personas tienen mascota, cuántos encuentros ocurrieron y cuántas llegaron a un final.",
          },
        ],
        arc: [
          ["problema", "En un evento lleno de gente, la mayoría habla solo con quienes ya conoce. Quien llega solo no sabe cómo iniciar una conversación, y el networking que el evento promete ocurre por casualidad y no deja huella."],
          ["decisao", "El juego trataría del evento mismo, y no de una situación cualquiera. La regla: la mascota solo avanza cuando hablas de verdad con alguien ahí. El jugador muestra el QR o el código de 4 letras de su mascota, la otra persona lo escanea o lo escribe, y el encuentro vale para los dos."],
          ["fiz", "Desarrollo, del producto a la puesta en producción, en pareja con Julio Akamine y en un día."],
          ["decisoes", "La mascota se arma en cinco pantallas breves, sin foto y sin registro largo. El motor del juego es una función pura, (estado, acción) → estado, lo que permite probar las reglas sin navegador. El núcleo funciona sin IA, a propósito: la historia es de autoría propia, y el juego sigue funcionando incluso con mala conexión en el evento. El servidor guarda el avance capítulo por capítulo y alimenta la pantalla gigante en vivo. Para que el juego no tenga atajos, el encuentro es mutuo, hay un intervalo entre encuentros y un bloqueo tras muchos códigos erróneos."],
          ["resultado", "1.er lugar entre 25 equipos. Premio de OpenAI: US$ 1.000 en créditos de Codex para el equipo y 12 meses de ChatGPT Pro para cada integrante."],
        ],
        gallery: {
          label: "Pantallas y ciclo de Quebra-Gelo",
          shots: [
            {
              tab: "Mapa y misión",
              alt: "Pantalla de Quebra-Gelo, en portugués: un mapa 3D en vóxeles con islas numeradas unidas por un camino hasta el escenario del evento y, al lado, la tarjeta de la Misión 1 de 4, \"Conheça alguém de outra área\" (Conoce a alguien de otra área), con el QR y el código de 4 letras del jugador y un campo para escribir el código de la otra persona.",
              caption: "El mapa 3D con las islas de las misiones y la tarjeta de la Misión 1: mostrar el código propio o escribir el de la otra persona.",
            },
            {
              tab: "Escenario del DevDay",
              alt: "Pantalla de Quebra-Gelo: el escenario del OpenAI DevDay Community Hackathon São Paulo en 3D, con las mascotas en vóxeles reunidas bajo confeti.",
              caption: "El escenario del DevDay al final del recorrido, con las mascotas reunidas.",
            },
            {
              tab: "El ciclo del juego",
              alt: "Diagrama de cuatro etapas en secuencia: la mascota armada en cinco pantallas, el encuentro real por QR o código de 4 letras, el avance guardado en el servidor y la pantalla gigante del evento en vivo.",
              caption: "El encuentro vale para los dos jugadores, y la pantalla gigante le muestra a la organización cuántos encuentros ocurrieron.",
              legends: [
                "Mascota en 5 pantallas",
                "Encuentro real (QR / código)",
                "Avance en el servidor",
                "Pantalla gigante en vivo",
              ],
            },
          ],
        },
        links: [
          {
            href: "https://github.com/JulioAkaminee/devday-hackathon",
            label: "código en GitHub",
          },
        ],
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
    seeCase: "ver el caso completo",
    noLink: "sin enlace público",
    products: {
      morada: {
        description: "Una app para inmigrantes: saldo real, Recorrido de documentos y resumen mensual de finanzas. Beta pública, pensada para España, Portugal, Irlanda y Estados Unidos, con la interfaz y los textos legales en portugués, español e inglés.",
        role: "Producto propio: aplicación, API, base de datos y puesta en producción.",
        thumbLink: { href: "https://getmorada.app", label: "Abrir el sitio de Morada" },
        thumbAlt: "Imagen de presentación de Morada en español, sobre fondo oscuro: el logo y el nombre \"morada\" arriba, el título \"El mejor amigo del inmigrante.\", la línea \"Dinero, trámites y gente de tu lado en el nuevo país. En português, español e English.\" y el símbolo de la casa en morado y blanco a la derecha.",
        ogVariant: "es",
        links: [
          {
            href: "https://getmorada.app",
            label: "sitio",
          },
          {
            href: "https://getmorada.app/beta",
            label: "beta pública",
          },
        ],
      },
      studoo: {
        description: "Una app de estudio con IA: la foto del cuaderno se convierte en un recorrido de lecciones con cita de página, el error se convierte en un puente de 3 pasos y el estudiante le enseña a Stu. En beta en la web, Android e iPhone. Hecha para el Hack Brasil 2026, categoría Acceso a la educación.",
        role: "Hecho con el equipo Ponto e Vírgula, junto con Julio Akamine.",
        thumbLink: { href: "https://hellostudoo.com.br", label: "Abrir el sitio de Studoo" },
        thumbAlt: "Imagen de presentación de Studoo, en portugués: el título \"Seu caderno vira lição.\" (Tu cuaderno se convierte en lección), la frase \"O Stu cria lições curtas e explica de outro jeito quando você erra.\" (Stu crea lecciones cortas y explica de otra forma cuando te equivocas), la dirección hellostudoo.com.br y Stu, la mascota azul con anteojos, mochila y un libro, rodeada de las formas de empezar una lección: foto del cuaderno, PDF o documento, o solo el tema.",
        links: [
          {
            href: "https://hellostudoo.com.br",
            label: "sitio",
          },
          {
            href: "https://app.hellostudoo.com.br",
            label: "demo sin cuenta",
          },
        ],
      },
      vellfinancing: {
        problem: "Una hoja de cálculo de finanzas se rompe en tres puntos: no se sincroniza entre dispositivos, no importa el extracto del banco y no sobrevive a un archivo dañado.",
        did: "Control de finanzas personales en pt-BR, en siete pantallas: Visión General, Por Pagar, Historial, Presupuesto, Metas, Inversiones y Configuración. Registra ingresos y gastos, importa extractos OFX o CSV con categorización por descripción y deduplicación por hash, y exporta a Excel, PDF y una copia de seguridad en JSON. Se entra con correo y contraseña o con Google (Google Identity Services, con el ID token verificado en el backend).",
        decision: "Los datos pasaron de un blob JSON en un KV a tablas relacionales en PostgreSQL, y toda consulta se limita al usuario del token. El frontend usa scripts clásicos, sin etapa de build, y una prueba falla si algún handler referenciado no existe. Costo aceptado: sin tree-shaking.",
        result: "30 pruebas automatizadas y CI que ejecuta lint y pruebas en cada push. La demo se abre en modo de solo lectura, sin cuenta y con datos ficticios, con el parámetro ?demo. Límites conocidos: un CSV separado por comas con decimales en coma solo se lee con el delimitador ;, y la edición del mismo registro en dos dispositivos a la vez conserva la última escritura.",
        role: "Desarrollo completo, desde cero.",
        thumbAlt: "Panel Visión General de MV Financing (en la app, Vell Financing) en modo demostración, tema oscuro, en portugués: las tarjetas de ingresos, gastos pagados, por pagar y saldo libre de diciembre de 2026, las listas de ingresos y gastos, el gráfico por categoría y el aviso \"Modo demonstração · dados fictícios · somente leitura\" (modo demostración, datos ficticios, solo lectura).",
        links: [
          {
            href: "https://vellfinancing.vercel.app/?demo",
            label: "ver la demo (solo lectura)",
          },
          {
            href: "https://github.com/miguelvzs/vellfinancing",
            label: "ver repositorio",
          },
        ],
      },
    },
    olderHeading: "Proyectos anteriores (web)",
    showOlder: "ver proyectos anteriores",
    older: {
      cortex: {
        description:
          "Panel administrativo para que un servicio de catering gestione el día a día: pedidos, eventos y control de la operación en un solo lugar.",
        role: "Desarrollo front-end e integración de los flujos operativos.",
        thumbAlt: "Captura de la demo de Cortex, un panel administrativo para un servicio de catering.",
      },
      modus: {
        description: "Sistema de gestión de mantenimiento: órdenes de trabajo, activos y equipos operativos reunidos en un solo lugar.",
        role: "Desarrollo front-end y modelado de los flujos de mantenimiento.",
        thumbAlt: "Captura de la demo de Modus, un sistema de gestión de mantenimiento.",
      },
      elos: {
        description:
          "Sistema de gestión con registro de usuarios, direcciones y establecimientos, mapa interactivo con Leaflet y búsqueda de código postal con la API ViaCEP. Datos en LocalStorage.",
        role: "Desarrollo front-end completo, desde cero.",
        thumbAlt: "Pantalla de inicio de ELOS, con los módulos de usuarios, direcciones, establecimientos y mensajes.",
      },
      assistenteEstudos: {
        title: "Asistente de Estudios",
        description: "Un chat de estudio en React que consulta la API de OpenAI mediante una función en el servidor. Mantiene los mensajes de la sesión, envía los últimos tres intercambios como contexto y aplica un límite diario de uso. La clave queda solo en el servidor.",
        role: "Trabajo individual de Desarrollo Web Front End en el IFSP: el front-end en React y la función de integración.",
        thumbAlt: "Pantalla de inicio del Asistente de Estudios (IFAI, IFSP Bragança Paulista), en portugués: la pregunta \"Vamos estudar?\" (¿Estudiamos?), filtros por materia, seis preguntas sugeridas y el cuadro para preguntar sobre los estudios.",
        links: [
          {
            href: "https://assistente-estudos-three.vercel.app",
            label: "abrir el sitio",
          },
          {
            href: "https://github.com/miguelvzs/assistente-estudos",
            label: "ver repositorio",
          },
        ],
      },
      tocaAi: {
        title: "Toca Aí",
        description: "Un reproductor y gestor de música en la terminal, en Python con orientación a objetos y SQLite3. Guarda artistas, álbumes, canciones y listas de reproducción en 6 tablas y reproduce con cola, modo aleatorio y repetición, además de historial e informes. Cada acción pasa por un menú, un repositorio y una única clase de base de datos, y hay pruebas automáticas.",
        role: "Actividad de Programación Orientada a Objetos en el IFSP: del modelo de datos al menú.",
        links: [
          {
            href: "https://github.com/miguelvzs/player-musicas-terminal",
            label: "ver repositorio",
          },
        ],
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
          "9 reglas de validación, con todos los motivos de cada registro en una sola pasada",
        ],
        diagramSteps: [
          "Hoja de cálculo de pedidos",
          "API (FastAPI)",
          "Reglas de negocio",
          "Agente relee los rechazados",
          "Registros recuperados",
        ],
        problem: "Las hojas de cálculo de pedidos llegan con ID vacío o duplicado, correo inválido, total que no coincide y plazo vencido.",
        decision: "Las reglas de negocio funcionan sin IA y viven en config.yaml: cambiar de dominio es editar YAML, no código. El agente solo ve lo que fue rechazado y solo corrige lo que se puede deducir de los otros campos del pedido: cliente, SKU, ID y plazo nunca se inventan, y cada corrección queda firmada en la hoja de cálculo. El mismo núcleo se expone por tres superficies, sin reglas duplicadas: la terminal, la API HTTP en FastAPI y un servidor MCP que habla JSON-RPC.",
        diagramAlt: "Flujo del validador: hoja de cálculo de pedidos, API en FastAPI, reglas de negocio, un agente que relee los rechazados y registros recuperados.",
        links: [
          {
            href: "#demo",
            label: "probar aquí abajo",
          },
          {
            href: "https://github.com/miguelvzs/validador-registros-tabulares",
            label: "ver repositorio",
          },
        ],
      },
      "pipeline-tendencia-conteudo": {
        description:
          "Lee lo que Brasil está buscando en el feed público de Google Trends, decide qué puede convertirse en estampado de funda, escribe el texto, crea el arte, compone el producto, arma el video vertical, publica en TikTok y confirma el resultado. De la señal a la publicación, sin nadie en el medio.",
        role: "Pipeline, integración con el agente y puesta en producción. Hecho como caso de un proceso de selección de pasantía en RPA.",
        highlights: [
          "0 de 10 tendencias aprobadas en una lectura real de Google Trends Brasil",
          "3 de 7 aprobadas en la lista de prueba con casos válidos",
          "8 a 15 s en la etapa de selección",
          "82 s de la señal a la publicación confirmada en una ejecución medida en una cuenta de prueba, y en la práctica de 1,5 a 3 min, porque el procesamiento de TikTok varía",
          "3 formas de dispararlo: n8n, API HTTP en FastAPI y terminal",
          "contenedor en Fly.io, con el contrato OpenAPI y los límites documentados en el repositorio",
        ],
        diagramSteps: ["Señal externa (API)", "Ingesta", "Agente clasifica", "Flujo ejecutado", "Publicación"],
        diagram: {
          alt: "Diagrama de seis etapas en secuencia: el radar lee Google Trends y hace la selección, el texto y el arte vectorial se crean en paralelo, el arte se compone por código sobre el producto, se arma el video vertical, la publicación sale en TikTok con la marca de contenido generado por IA y la confirmación sigue el estado hasta el final.",
          caption: "Las seis etapas de cada ejecución, de la señal a la publicación confirmada.",
          legends: [
            "Radar: Google Trends y selección",
            "Creación en paralelo: texto y arte vectorial",
            "Composición por código sobre el producto",
            "Video 9:16 (1080×1920)",
            "Publicación en TikTok, con la marca de IA",
            "Confirmación asíncrona",
          ],
        },
        problem: "Una fábrica bajo demanda no tiene inventario que liquidar: si una estética se viraliza el martes, puede estar impresa en una funda el martes. El cuello de botella es el marketing. Entre detectar la tendencia y tener la publicación en línea hay un brief, un diseñador, una aprobación y una cola, y la ventana de atención ya se cerró.",
        decision: "El radar existe principalmente para rechazar. En una lectura real, el feed trajo política, un proceso judicial, un club de fútbol, el nombre de una persona y un probable accidente, y nada de eso se convierte en estampado. La selección bloquea política, tragedia, personas reales, marcas de terceros y clubes, y devolver una lista vacía es el resultado esperado. Cuando nada pasa, un catálogo curado de 14 movimientos estéticos, en 3 productos (42 combinaciones), toma el relevo sin detener la publicación. El arte se compone sobre la silueta de la funda por código, no por IA, para que sea exactamente la que produciría la fábrica.",
        links: [
          {
            href: "https://github.com/miguelvzs/pipeline-tendencia-conteudo",
            label: "ver repositorio y documentación",
          },
        ],
      },
    },
    social: {
      heading: "Impacto social y herramientas abiertas",
      lead: "Trabajos para el CRIE, la APAE de Extrema, y una herramienta de estudio de acceso libre. El código de todos está en GitHub.",
      items: [
        {
          slug: "site-crie",
          title: "CRIE / APAE de Extrema: sitio institucional",
          problem: "El CRIE atiende gratuitamente a personas con discapacidad y a sus familias en Extrema (MG) desde 1991. El sitio anterior era un WordPress abandonado en 2019.",
          did: "Un sitio en línea en Next.js 16 (App Router), TypeScript y Tailwind CSS v4: una página única con anclas y una ruta de noticias en MDX. Todo el texto vive en un archivo JSON fuera de los componentes, así que editar el contenido no exige tocar React.",
          decision: "Accesibilidad WCAG 2.1 AA como requisito de negocio, porque la institución atiende a personas con discapacidad: control de tamaño de fuente y de contraste, VLibras, enlace para saltar al contenido y foco visible, y tipografía en rem para que el A+ y el A- funcionen. Sin carrusel, porque esconde contenido. El formulario de contacto usa un honeypot en lugar de captcha, porque el captcha bloquea justamente al público del sitio, y exige consentimiento LGPD explícito.",
          result: "En línea en crieextrema.vercel.app. Según el README, todavía falta conectar el flujo de donación, y lo que no tiene fuente aparece como alternativa visible, nunca como un valor inventado.",
          role: "Desarrollo del sitio, a partir de un paquete de diseño.",
          links: [
            {
              href: "https://crieextrema.vercel.app",
              label: "abrir el sitio",
            },
            {
              href: "https://github.com/miguelvzs/site-crie",
              label: "ver repositorio",
            },
          ],
          thumbAlt: "Sección Historia del sitio del CRIE, Centro de Integração Especial de Extrema (MG), en portugués: el encabezado con el logo y el botón \"Doar agora\" (Donar ahora), el título \"Trinta e cinco anos de reconhecimento\" (Treinta y cinco años de reconocimiento), una foto de la sede con un ipê blanco en flor, sin personas, y la línea de tiempo de 1991 a 2016, desde la fundación hasta la autorización como centro de atención educativa especializada.",
        },
        {
          slug: "sistema-demandas-crie",
          title: "CRIE / APAE de Extrema: sistema de demandas",
          problem: "El equipo del CRIE reúne demandas en reuniones semanales, y hoy quedan en papel y en hojas de cálculo, sin un control central. Retomar una demanda antigua lleva tiempo, y algunas se olvidan sin concluirse.",
          did: "Un sistema web para registrar y seguir las demandas y guardar el historial de forma consultable. Es un proyecto de extensión de la carrera de Análisis y Desarrollo de Sistemas del IFSP, en un equipo de cinco personas. Me encargué del back-end: API REST en Python y Flask orientada a objetos, PostgreSQL y migraciones con Alembic. El front-end es en React, y la base de datos se levanta con Docker Compose.",
          decision: "Privacidad desde los requisitos. El sistema maneja datos de personas atendidas, algunas menores de edad, así que el repositorio solo tiene datos ficticios: ningún dato real de las personas atendidas ni de sus familias se versiona, se usa en desarrollo ni se muestra en prototipos.",
          result: "Lo que es público es el código y la documentación: plan de proyecto, requisitos y reparto de roles. No hay una demostración en línea.",
          role: "Desarrollador back-end, en un equipo de cinco.",
          links: [
            {
              href: "https://github.com/miguelvzs/sistema-demandas-crie",
              label: "ver repositorio",
            },
          ],
          thumbAlt: "Diagrama del sistema: la reunión del equipo lleva las demandas a la interfaz web, que se comunica con la API REST, que guarda en la base de datos con migraciones; la interfaz, la API y la base quedan dentro de una frontera punteada con un candado, la privacidad desde los requisitos.",
          thumbCaption: "De la reunión al registro en la base de datos: interfaz en React, API en Flask y PostgreSQL con Alembic, dentro de la frontera de privacidad (LGPD).",
        },
        {
          slug: "poo-visual",
          title: "POO Visual",
          problem: "Estudiar Programación Orientada a Objetos en Python suele exigir instalar un entorno antes de la primera línea. La propuesta fue estudiar sin instalar nada.",
          did: "Un sitio de estudio para la materia de POO de la carrera de Análisis y Desarrollo de Sistemas del IFSP Bragança Paulista, con Python ejecutándose en el propio navegador mediante Pyodide: lecciones, ejercicios con corrección, cuestionario, notas y dibujo sobre las pantallas. Las notas, los dibujos y el avance quedan en el localStorage de quien lo usa.",
          decision: "Son archivos estáticos, y basta un servidor local para ejecutarlo. Dos funciones de Vercel guardan el registro de estudio en la nube, y el sitio sigue funcionando sin ellas.",
          result: "En línea en poo-visual.vercel.app, con el código disponible en GitHub. El contenido se generó con apoyo de IA a partir del material de la materia y debe verificarse antes de usarlo como fuente.",
          role: "Desarrollo completo.",
          links: [
            {
              href: "https://poo-visual.vercel.app",
              label: "abrir el sitio",
            },
            {
              href: "https://github.com/miguelvzs/poo-visual",
              label: "ver repositorio",
            },
          ],
          thumbAlt: "Pantalla de inicio de POO Visual, en portugués: el título, la descripción de las diez lecciones, el avance de 0 de 10 lecciones con el botón para empezar la Lección 1, la lista de lecciones al costado y, arriba, las herramientas de foco, dibujo y notas.",
        },
      ],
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
