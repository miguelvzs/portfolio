// Fontes: os SKILL.md das 9 skills (Shared/skills-miguel/skills/), o LinkedIn público (EnviaMind),
// os fatos já aprovados do portfólio para Vell e Morada (pt.ts, SPEC-RODADA.md §3) e o processo desta rodada
// (SPEC-RODADA.md, REVISAO-BRIEFING.md, RETOMADA.md). O repositório metodo-miguel é privado (gh, 27/11/2026).
export default {
  pt: {
    title: "Método Miguel: 9 skills reutilizáveis entre EnviaMind, Vell e Morada",
    description:
      "Nove skills, instruções reutilizáveis que eu e os agentes com quem trabalho seguimos: como escolher a menor combinação útil de métodos, exigir prova para passar de fase e separar o observado do inferido e do decidido.",
    ogDescription:
      "Como escolher a menor combinação útil de métodos, exigir prova para passar de fase e retomar trabalho sem perder o fio.",
    date: "novembro de 2026",
    isoDate: "2026-11-27",
    lead:
      "No EnviaMind, na Vell e no Morada apareceram os mesmos tropeços: começar sem contrato, mudar uma tela sem ter com o que comparar, publicar sem saber como voltar. Escrevi o que funcionou como nove skills. Uma skill é uma instrução escrita e reutilizável: diz quando usar um método, em que ordem trabalhar e que prova exigir. Eu e os agentes de IA com quem trabalho seguimos as mesmas. Uma delas, a metodo-miguel, decide quais das outras oito entram em cada entrega.",
    body: `
<h2>O problema</h2>
<p>Existem dois jeitos de errar com método. O primeiro é não ter nenhum, e cada projeto reinventa a ordem das coisas. O segundo é aplicar todos sempre: uma correção de texto passa por especificação, piloto e revisão em duas passadas, e o processo pesa mais do que a entrega.</p>
<p>A skill principal trata o segundo erro como antipadrão, com essas palavras: aplicar todos os métodos por padrão. O trabalho dela é escolher pouco e escolher certo.</p>

<h2>A skill que escolhe as outras</h2>
<p>A metodo-miguel começa por duas perguntas. O que muda nesta entrega, e como o responsável vai reconhecer o resultado? E quem aprova o quê: escopo, conteúdo, dados, custos e ações externas. Uma aprovação de design cobre os cenários que foram apresentados, e mais nada. Mudar efeito, permissão ou publicação é outra decisão, com outro dono.</p>
<p>Depois ela lê o sinal da entrega e aponta por onde começar. Cada skill satélite tem uma prova mínima para a entrega passar adiante:</p>
<dl class="pairs">
  <div><dt>especificar-e-planejar</dt><dd>Problema sem contrato, feature nova ou dívida sem diagnóstico. Prova: a primeira fatia, a decisão e o aceite estão claros.</dd></div>
  <div><dt>refatorar-frontend</dt><dd>Um frontend que já existe vai mudar. Prova: uma base comparável e as invariantes definidas.</dd></div>
  <div><dt>desenhar-jornadas</dt><dd>Alguém precisa concluir uma tarefa com menos esforço. Prova: as ações preservadas e um fluxo testável.</dd></div>
  <div><dt>validar-e-versionar</dt><dd>Um diff ou artefato precisa de avaliação. Prova: achados reproduzidos e um veredito.</dd></div>
  <div><dt>seguranca-e-integracoes</dt><dd>Dados, papéis, automação ou integração com efeitos. Prova: as fronteiras e os casos de recusa.</dd></div>
  <div><dt>implantar-e-pilotar</dt><dd>Abrir homologação, piloto, rollout ou release. Prova: ambiente, autorização e caminho de recuperação.</dd></div>
  <div><dt>coordenar-agentes</dt><dd>Várias pessoas ou agentes trabalhando em paralelo. Prova: donos, limites e dependências acordados.</dd></div>
  <div><dt>produzir-midia-com-prova</dt><dd>Tutorial, demonstração ou apresentação com tempo. Prova: storyboard e amostra aprovada por meio de exibição.</dd></div>
</dl>
<p>Uma correção de texto num site pode precisar só de validar-e-versionar. Uma integração que escreve em outro sistema começa em especificar-e-planejar, passa por seguranca-e-integracoes e termina em implantar-e-pilotar. A mesma prova pode servir a duas etapas, como um teste por papel que comprova autorização e, ao mesmo tempo, que nenhuma ação sumiu da jornada.</p>

<h2>Observado, inferido e decidido</h2>
<p>O primeiro passo de execução da metodo-miguel é diferenciar três coisas: o que foi observado, o que foi inferido e o que foi decidido. Parece óbvio até aparecer um número sem data. "12 prévias" é uma inferência sobre o presente. "12 prévias até 12/11/2026" é uma observação, e é assim que esse número aparece no caso da Vell.</p>
<p>A regra vale para texto público também. Neste portfólio, o Studoo aparecia como "em especificação" até eu confirmar que ele já estava em beta. A frase mudou quando a fonte mudou, e não antes. Quando uma decisão ainda não foi tomada, a skill de especificação manda escrever "aberta", com o impacto e a etapa que ela bloqueia, em vez de preencher o buraco com uma suposição.</p>

<h2>Prova para passar de fase</h2>
<p>Toda skill termina com a mesma seção: o que entregar, quando reprovar e quais antipadrões evitar. Os antipadrões são o que mais uso no dia a dia, porque descrevem erros concretos:</p>
<ul>
  <li>contar o sucesso do job de deploy como se fosse a resposta do endereço final (implantar-e-pilotar);</li>
  <li>tratar mudança de menu como controle de acesso (refatorar-frontend);</li>
  <li>reduzir cliques escondendo a ação (desenhar-jornadas);</li>
  <li>promover uma hipótese a causa só porque ela se repetiu (especificar-e-planejar);</li>
  <li>renderizar tudo antes de validar uma amostra (produzir-midia-com-prova).</li>
</ul>
<p>Uma passagem sem prova volta. Se a prova pedida é inviável, a skill pede que se diga qual risco fica aberto e quem precisa aceitá-lo, em vez de pular a etapa em silêncio.</p>

<h2>Onde cada uma aparece nos projetos</h2>
<p>As skills foram escritas em novembro de 2026, depois de boa parte desse trabalho. Os exemplos abaixo são a minha leitura de onde cada prática já estava em uso, e não a afirmação de que a skill existia na época.</p>
<h3>especificar-e-planejar</h3>
<p>No EnviaMind, o processo é spec-driven: especificação antes do código e decisões registradas em ADRs. Esta rodada do portfólio também começou por uma spec com fatias, decisões fechadas e critérios de aceite antes de qualquer commit.</p>
<h3>refatorar-frontend</h3>
<p>A identidade deste site tem uma versão de referência fixa, a de outubro, e cada mudança é comparada a ela. Na primeira fatia desta rodada, a medição em 768 px achou uma rolagem lateral de 13 px no menu do topo. A comparação com a base mostrou que o problema já existia antes da mudança, e isso definiu como ele foi tratado: uma correção separada, num commit próprio, e não uma regressão escondida dentro de outro trabalho.</p>
<h3>desenhar-jornadas</h3>
<p>No Morada, a premissa é a pessoa usando o celular na rua, muitas vezes com uma mão só. O login só por código no e-mail virou senha, para quem entra todo dia não precisar abrir o e-mail. A capacidade continuou a mesma, e a tarefa ficou mais curta.</p>
<h3>validar-e-versionar</h3>
<p>Na Enviagora, todo PR passa por testes automatizados (Vitest e Playwright) e por revisão antes de ir ao ar. Na Vell, a revisão independente dá nota por critério e só aprova com todos em 8,5 ou mais. Aqui no portfólio, cada fatia é revisada por um agente de outra família de modelo, com severidade de 0 a 4 e evidência para cada achado.</p>
<h3>seguranca-e-integracoes</h3>
<p>No EnviaMind, o RBAC é calculado no servidor, o banco usa RLS e as integrações com ClickUp e ZapSign passam por outbox. No gravador de reuniões, o agente propõe e uma pessoa aprova antes de qualquer tarefa ser criada, que é a separação entre resposta, rascunho e execução que a skill pede. No Morada, o app acessa o banco só pela API e não carrega segredos de banco no aparelho, e saldo e totais são calculados só no servidor.</p>
<h3>implantar-e-pilotar</h3>
<p>No EnviaMind, o deploy em produção só sai com aprovação, e a migração do Hub de RH teve ensaio completo em QA, validação por contagem e checksum e rollback pronto. O Morada está em beta público, com build no TestFlight desde 26/10/2026 e os primeiros testadores de fora já cadastrados. As prévias da Vell vão ao ar com noindex, e a skill obriga a chamar isso pelo nome certo: política de indexação, e não proteção de acesso, porque quem tem o link abre.</p>
<h3>coordenar-agentes</h3>
<p>Na Vell, cada agente tem um papel, e quem constrói não revisa. Nesta rodada do portfólio, um agente orquestra, outro constrói e um terceiro, de outra família de modelo, revisa. Cada fatia fecha com um arquivo de retomada: o SHA atual, os checks que passaram, os bloqueios e o próximo passo seguro. Se o trabalho parar no meio, quem retoma confere esse estado antes de continuar.</p>
<h3>produzir-midia-com-prova</h3>
<p>Esta ainda não tem um exemplo público nesses três projetos. Ela existe para tutoriais e demonstrações em vídeo, em que o erro mais caro é renderizar tudo e só então descobrir que o texto não se lê no celular.</p>

<h2>Limites</h2>
<p>Uma skill não substitui julgamento. Ela diz o que reprovar e em que ordem trabalhar, mas não diz o que construir. As nove são recentes e saíram do que funcionou nesses projetos, então o teste de verdade é o próximo projeto que começar com elas desde o primeiro dia. O repositório em que elas ficam ainda é privado.</p>
`,
    sources:
      "O texto das skills vem dos próprios arquivos SKILL.md. Os fatos do EnviaMind estão no meu perfil público do LinkedIn (novembro de 2026); os da Vell e do Morada são os mesmos dos casos deste portfólio. O exemplo do menu em 768 px é da primeira fatia desta rodada do site.",
  },

  en: {
    title: "The Miguel Method: 9 reusable skills across EnviaMind, Vell and Morada",
    description:
      "Nine skills, reusable instructions that I and the AI agents I work with follow: how to pick the smallest useful combination of methods, require proof before moving to the next phase and keep what was observed apart from what was inferred or decided.",
    ogDescription:
      "How to pick the smallest useful combination of methods, require proof before moving on and resume work without losing the thread.",
    date: "November 2026",
    isoDate: "2026-11-27",
    lead:
      "EnviaMind, Vell and Morada kept tripping over the same things: starting without a contract, changing a screen with nothing to compare it to, shipping without knowing how to roll back. I wrote down what worked as nine skills. A skill is a written, reusable instruction: it says when to use a method, in what order to work and what proof to require. The AI agents I work with and I follow the same ones. One of them, metodo-miguel, decides which of the other eight go into each delivery.",
    body: `
<h2>The problem</h2>
<p>There are two ways to get method wrong. The first is having none, so every project reinvents the order of things. The second is applying all of them every time: a copy fix goes through a spec, a pilot and a two-pass review, and the process weighs more than the delivery.</p>
<p>The main skill lists the second mistake as an anti-pattern, in so many words: applying every method by default. Its job is to pick few methods and pick the right ones.</p>

<h2>The skill that picks the others</h2>
<p>metodo-miguel starts with two questions. What changes in this delivery, and how will the owner recognize the result? And who approves what: scope, content, data, costs and external actions. A design approval covers the scenarios that were shown, and nothing else. Changing an effect, a permission or what gets published is a separate decision, with a separate owner.</p>
<p>Then it reads the signal and points to where to start. Each satellite skill has a minimum proof for the delivery to move on:</p>
<dl class="pairs">
  <div><dt>especificar-e-planejar</dt><dd>Specify and plan. A problem with no contract, a new feature or debt with no diagnosis. Proof: the first slice, the decision and the acceptance are clear.</dd></div>
  <div><dt>refatorar-frontend</dt><dd>Refactor a frontend. An existing frontend is about to change. Proof: a comparable baseline and defined invariants.</dd></div>
  <div><dt>desenhar-jornadas</dt><dd>Design journeys. Someone needs to finish a task with less effort. Proof: preserved actions and a testable flow.</dd></div>
  <div><dt>validar-e-versionar</dt><dd>Validate and version. A diff or artifact needs evaluation. Proof: reproduced findings and a verdict.</dd></div>
  <div><dt>seguranca-e-integracoes</dt><dd>Security and integrations. Data, roles, automation or integrations with side effects. Proof: the boundaries and the refusal cases.</dd></div>
  <div><dt>implantar-e-pilotar</dt><dd>Deploy and pilot. Opening staging, a pilot, a rollout or a release. Proof: environment, authorization and a recovery path.</dd></div>
  <div><dt>coordenar-agentes</dt><dd>Coordinate agents. Several people or agents working in parallel. Proof: agreed owners, limits and dependencies.</dd></div>
  <div><dt>produzir-midia-com-prova</dt><dd>Produce media with proof. A tutorial, demo or timed presentation. Proof: a storyboard and a sample approved for each display medium.</dd></div>
</dl>
<p>A copy fix on a website may only need validar-e-versionar. An integration that writes to another system starts with especificar-e-planejar, goes through seguranca-e-integracoes and ends with implantar-e-pilotar. One proof can serve two steps, like a per-role test that proves authorization and, at the same time, that no action disappeared from the journey.</p>

<h2>Observed, inferred and decided</h2>
<p>The first execution step in metodo-miguel is telling three things apart: what was observed, what was inferred and what was decided. It sounds obvious until a number shows up without a date. "12 previews" is an inference about the present. "12 previews up to 11/12/2026" is an observation, and that's how the number appears in the Vell case.</p>
<p>The rule applies to public copy too. On this portfolio, Studoo was listed as "in specification" until I confirmed it was already in beta. The sentence changed when the source changed, not before. When a decision hasn't been made yet, the specification skill says to write "open", with its impact and the step it blocks, instead of filling the gap with an assumption.</p>

<h2>Proof before moving on</h2>
<p>Every skill ends with the same section: what to deliver, when to reject and which anti-patterns to avoid. The anti-patterns are what I use most day to day, because they describe concrete mistakes:</p>
<ul>
  <li>counting a successful deploy job as if it were the response from the final address (implantar-e-pilotar);</li>
  <li>treating a menu change as access control (refatorar-frontend);</li>
  <li>cutting clicks by hiding the action (desenhar-jornadas);</li>
  <li>promoting a hypothesis to a cause just because it came up again (especificar-e-planejar);</li>
  <li>rendering everything before validating a sample (produzir-midia-com-prova).</li>
</ul>
<p>A handoff without proof goes back. If the required proof isn't feasible, the skill asks you to state which risk stays open and who has to accept it, instead of quietly skipping the step.</p>

<h2>Where each one shows up in the projects</h2>
<p>The skills were written in November 2026, after much of this work. The examples below are my reading of where each practice was already in use, not a claim that the skill existed at the time.</p>
<h3>especificar-e-planejar</h3>
<p>At EnviaMind, the process is spec-driven: a spec before code and decisions recorded as ADRs. This round of the portfolio also started from a spec with slices, settled decisions and acceptance criteria before any commit.</p>
<h3>refatorar-frontend</h3>
<p>This site's identity has a fixed reference version, the October one, and every change is compared against it. In the first slice of this round, measuring at 768 px found 13 px of horizontal scroll in the top menu. Comparing with the baseline showed the problem already existed before the change, and that set how it was handled: a separate fix in its own commit, not a regression buried inside other work.</p>
<h3>desenhar-jornadas</h3>
<p>Morada assumes a person using their phone on the street, often one-handed. Email-code-only login became a password, so people who sign in every day don't have to open their email. The capability stayed the same, and the task got shorter.</p>
<h3>validar-e-versionar</h3>
<p>At Enviagora, every PR goes through automated tests (Vitest and Playwright) and review before it ships. At Vell, the independent review scores each criterion and only approves with all of them at 8.5 or above. Here on the portfolio, each slice is reviewed by an agent from a different model family, with severity from 0 to 4 and evidence for each finding.</p>
<h3>seguranca-e-integracoes</h3>
<p>At EnviaMind, RBAC is computed on the server, the database uses RLS and the integrations with ClickUp and ZapSign go through an outbox. In the meeting recorder, the agent proposes and a person approves before any task is created, which is the split between answer, draft and execution the skill asks for. In Morada, the app reaches the database only through the API and carries no database secrets on the device, and balance and totals are computed only on the server.</p>
<h3>implantar-e-pilotar</h3>
<p>At EnviaMind, production deploys only go out with approval, and the HR Hub migration had a full rehearsal in QA, row count and checksum validation and rollback ready. Morada is in public beta, with a TestFlight build since 10/26/2026 and the first outside testers already signed up. Vell's previews go live with noindex, and the skill insists on calling that by its right name: an indexing policy, not access protection, since anyone with the link can open it.</p>
<h3>coordenar-agentes</h3>
<p>At Vell, each agent has a role, and whoever builds doesn't review. In this round of the portfolio, one agent orchestrates, another builds and a third, from a different model family, reviews. Each slice closes with a handoff note: the current SHA, the checks that passed, the blockers and the next safe step. If work stops halfway, whoever picks it up checks that state before going on.</p>
<h3>produzir-midia-com-prova</h3>
<p>This one doesn't have a public example in these three projects yet. It exists for tutorials and video demos, where the most expensive mistake is rendering everything and only then finding out the text can't be read on a phone.</p>

<h2>Limits</h2>
<p>A skill doesn't replace judgment. It says what to reject and in what order to work, but not what to build. The nine are recent and came out of what worked in these projects, so the real test is the next project that starts with them from day one. The repository they live in is still private.</p>
`,
    sources:
      "The wording of the skills comes from their own SKILL.md files. The EnviaMind facts are on my public LinkedIn profile (November 2026); the Vell and Morada facts are the same as in this portfolio's cases. The 768 px menu example is from the first slice of this round of the site.",
  },

  es: {
    title: "Método Miguel: 9 skills reutilizables entre EnviaMind, Vell y Morada",
    description:
      "Nueve skills, instrucciones reutilizables que sigo junto con los agentes de IA con los que trabajo: cómo elegir la menor combinación útil de métodos, exigir pruebas para pasar de fase y separar lo observado de lo inferido y lo decidido.",
    ogDescription:
      "Cómo elegir la menor combinación útil de métodos, exigir pruebas para pasar de fase y retomar el trabajo sin perder el hilo.",
    date: "noviembre de 2026",
    isoDate: "2026-11-27",
    lead:
      "En EnviaMind, en Vell y en Morada aparecieron los mismos tropiezos: empezar sin contrato, cambiar una pantalla sin nada con qué compararla, publicar sin saber cómo volver atrás. Escribí lo que funcionó como nueve skills. Una skill es una instrucción escrita y reutilizable: dice cuándo usar un método, en qué orden trabajar y qué prueba exigir. Los agentes de IA con los que trabajo y yo seguimos las mismas. Una de ellas, metodo-miguel, decide cuáles de las otras ocho entran en cada entrega.",
    body: `
<h2>El problema</h2>
<p>Hay dos formas de equivocarse con el método. La primera es no tener ninguno, y cada proyecto reinventa el orden de las cosas. La segunda es aplicarlos todos siempre: una corrección de texto pasa por especificación, piloto y revisión en dos pasadas, y el proceso pesa más que la entrega.</p>
<p>La skill principal trata el segundo error como antipatrón, con estas palabras: aplicar todos los métodos por defecto. Su trabajo es elegir poco y elegir bien.</p>

<h2>La skill que elige a las demás</h2>
<p>metodo-miguel empieza con dos preguntas. ¿Qué cambia en esta entrega y cómo va a reconocer el resultado el responsable? ¿Y quién aprueba qué: alcance, contenido, datos, costos y acciones externas? Una aprobación de diseño cubre los escenarios que se presentaron, y nada más. Cambiar un efecto, un permiso o lo que se publica es otra decisión, con otro responsable.</p>
<p>Después lee la señal de la entrega e indica por dónde empezar. Cada skill satélite tiene una prueba mínima para que la entrega avance:</p>
<dl class="pairs">
  <div><dt>especificar-e-planejar</dt><dd>Especificar y planificar. Un problema sin contrato, una funcionalidad nueva o una deuda sin diagnóstico. Prueba: la primera entrega parcial, la decisión y la aceptación están claras.</dd></div>
  <div><dt>refatorar-frontend</dt><dd>Refactorizar un frontend. Un frontend que ya existe va a cambiar. Prueba: una base comparable y las invariantes definidas.</dd></div>
  <div><dt>desenhar-jornadas</dt><dd>Diseñar recorridos. Alguien necesita terminar una tarea con menos esfuerzo. Prueba: las acciones preservadas y un flujo que se pueda probar.</dd></div>
  <div><dt>validar-e-versionar</dt><dd>Validar y versionar. Un diff o un artefacto necesita evaluación. Prueba: hallazgos reproducidos y un veredicto.</dd></div>
  <div><dt>seguranca-e-integracoes</dt><dd>Seguridad e integraciones. Datos, roles, automatización o integraciones con efectos. Prueba: los límites y los casos de rechazo.</dd></div>
  <div><dt>implantar-e-pilotar</dt><dd>Implantar y pilotar. Abrir un entorno de pruebas, un piloto, un despliegue gradual o una versión. Prueba: entorno, autorización y camino de recuperación.</dd></div>
  <div><dt>coordenar-agentes</dt><dd>Coordinar agentes. Varias personas o agentes trabajando en paralelo. Prueba: responsables, límites y dependencias acordados.</dd></div>
  <div><dt>produzir-midia-com-prova</dt><dd>Producir contenido audiovisual con pruebas. Un tutorial, una demostración o una presentación con tiempo. Prueba: guion gráfico y una muestra aprobada en cada medio de exhibición.</dd></div>
</dl>
<p>Una corrección de texto en un sitio puede necesitar solo validar-e-versionar. Una integración que escribe en otro sistema empieza en especificar-e-planejar, pasa por seguranca-e-integracoes y termina en implantar-e-pilotar. Una misma prueba puede servir a dos etapas, como una prueba por rol que demuestra la autorización y, a la vez, que ninguna acción desapareció del recorrido.</p>

<h2>Observado, inferido y decidido</h2>
<p>El primer paso de ejecución de metodo-miguel es distinguir tres cosas: lo que se observó, lo que se infirió y lo que se decidió. Parece obvio hasta que aparece un número sin fecha. "12 vistas previas" es una inferencia sobre el presente. "12 vistas previas hasta el 12/11/2026" es una observación, y así aparece ese número en el caso de Vell.</p>
<p>La regla también vale para los textos públicos. En este portafolio, Studoo figuraba como "en especificación" hasta que confirmé que ya estaba en beta. La frase cambió cuando cambió la fuente, no antes. Cuando una decisión todavía no se tomó, la skill de especificación indica escribir "abierta", con su impacto y la etapa que bloquea, en lugar de llenar el hueco con una suposición.</p>

<h2>Pruebas para pasar de fase</h2>
<p>Cada skill termina con la misma sección: qué entregar, cuándo rechazar y qué antipatrones evitar. Los antipatrones son lo que más uso en el día a día, porque describen errores concretos:</p>
<ul>
  <li>contar el éxito de la tarea de despliegue como si fuera la respuesta de la dirección final (implantar-e-pilotar);</li>
  <li>tratar un cambio de menú como control de acceso (refatorar-frontend);</li>
  <li>reducir clics escondiendo la acción (desenhar-jornadas);</li>
  <li>convertir una hipótesis en causa solo porque se repitió (especificar-e-planejar);</li>
  <li>renderizar todo antes de validar una muestra (produzir-midia-com-prova).</li>
</ul>
<p>Un traspaso sin prueba vuelve atrás. Si la prueba pedida es inviable, la skill pide decir qué riesgo queda abierto y quién tiene que aceptarlo, en lugar de saltarse la etapa en silencio.</p>

<h2>Dónde aparece cada una en los proyectos</h2>
<p>Las skills se escribieron en noviembre de 2026, después de buena parte de este trabajo. Los ejemplos de abajo son mi lectura de dónde ya se usaba cada práctica, no la afirmación de que la skill existía en ese momento.</p>
<h3>especificar-e-planejar</h3>
<p>En EnviaMind, el proceso parte de la especificación: especificación antes del código y decisiones registradas en ADRs. Esta ronda del portafolio también empezó con una especificación con entregas parciales, decisiones cerradas y criterios de aceptación antes de cualquier commit.</p>
<h3>refatorar-frontend</h3>
<p>La identidad de este sitio tiene una versión de referencia fija, la de octubre, y cada cambio se compara con ella. En la primera entrega de esta ronda, la medición a 768 px encontró un desplazamiento horizontal de 13 px en el menú superior. La comparación con la base mostró que el problema ya existía antes del cambio, y eso definió cómo se trató: una corrección aparte, en su propio commit, y no una regresión escondida dentro de otro trabajo.</p>
<h3>desenhar-jornadas</h3>
<p>En Morada, la premisa es una persona que usa el teléfono en la calle, muchas veces con una sola mano. El inicio de sesión solo con código por correo pasó a ser con contraseña, para que quien entra todos los días no tenga que abrir el correo. La capacidad siguió siendo la misma, y la tarea se acortó.</p>
<h3>validar-e-versionar</h3>
<p>En Enviagora, cada PR pasa por pruebas automatizadas (Vitest y Playwright) y por revisión antes de salir a producción. En Vell, la revisión independiente califica cada criterio y solo aprueba con todos en 8,5 o más. Aquí en el portafolio, cada entrega la revisa un agente de otra familia de modelos, con severidad de 0 a 4 y evidencia para cada hallazgo.</p>
<h3>seguranca-e-integracoes</h3>
<p>En EnviaMind, el RBAC se calcula en el servidor, la base de datos usa RLS y las integraciones con ClickUp y ZapSign pasan por un outbox. En el grabador de reuniones, el agente propone y una persona aprueba antes de que se cree cualquier tarea, que es la separación entre respuesta, borrador y ejecución que pide la skill. En Morada, la app accede a la base de datos solo a través de la API y no guarda secretos de la base de datos en el dispositivo, y el saldo y los totales se calculan solo en el servidor.</p>
<h3>implantar-e-pilotar</h3>
<p>En EnviaMind, el despliegue a producción solo sale con aprobación, y la migración del Hub de RR. HH. tuvo un ensayo completo en QA, validación por conteo y checksum y la reversión lista. Morada está en beta pública, con versión de prueba en TestFlight desde el 26/10/2026 y los primeros usuarios de prueba externos ya registrados. Las vistas previas de Vell se publican con noindex, y la skill obliga a llamarlo por su nombre: una política de indexación, no una protección de acceso, porque quien tiene el enlace la abre.</p>
<h3>coordenar-agentes</h3>
<p>En Vell, cada agente tiene un rol, y quien construye no revisa. En esta ronda del portafolio, un agente coordina, otro construye y un tercero, de otra familia de modelos, revisa. Cada entrega cierra con un registro para retomar el trabajo: el SHA actual, las verificaciones que pasaron, los bloqueos y el próximo paso seguro. Si el trabajo se detiene a mitad de camino, quien lo retoma verifica ese estado antes de seguir.</p>
<h3>produzir-midia-com-prova</h3>
<p>Esta todavía no tiene un ejemplo público en estos tres proyectos. Existe para tutoriales y demostraciones en video, donde el error más caro es renderizar todo y solo entonces descubrir que el texto no se lee en el teléfono.</p>

<h2>Límites</h2>
<p>Una skill no reemplaza el criterio. Dice qué rechazar y en qué orden trabajar, pero no qué construir. Las nueve son recientes y salieron de lo que funcionó en estos proyectos, así que la prueba de verdad es el próximo proyecto que empiece con ellas desde el primer día. El repositorio donde están todavía es privado.</p>
`,
    sources:
      "El texto de las skills viene de sus propios archivos SKILL.md. Los datos de EnviaMind están en mi perfil público de LinkedIn (noviembre de 2026); los de Vell y Morada son los mismos de los casos de este portafolio. El ejemplo del menú a 768 px es de la primera entrega de esta ronda del sitio.",
  },
}
