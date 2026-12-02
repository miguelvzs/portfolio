// Fatos do EnviaMind: só o perfil público do LinkedIn (Documents/dev/personal/linkedin-2026-11.md).
// Fatos da Vell: os mesmos já aprovados no caso do portfólio (src/lib/messages/pt.ts) e na SPEC-RODADA.md §3.
// Contas feitas aqui: 13,4% ≈ 1 em 7,5 palavras; 7,6% ≈ 1 em 13; queda relativa de cerca de 43%.
export default {
  pt: {
    title: "IA em produção com prova: âncoras, benchmarks e portões humanos",
    description:
      "Como faço a saída de um modelo virar ação só com prova: contrato em Zod, âncora no trecho de origem, limiar de confiança, benchmark e aprovação humana, no EnviaMind e na Vell.",
    ogDescription:
      "Contrato, âncora no trecho de origem, limiar de confiança, benchmark e aprovação humana: o que uso para a saída de um modelo virar ação.",
    date: "novembro de 2026",
    isoDate: "2026-11-27",
    lead:
      "Um modelo de linguagem erra com a mesma confiança com que acerta. Em produção, o erro não fica numa tela de chat: vira uma tarefa no ClickUp, um cadastro de admissão, uma leitura de placa proposta à pessoa da portaria ou um site com o telefone errado. Aqui junto o que uso para que a saída de um modelo só vire ação com prova, no EnviaMind, na Enviagora, e na Vell, minha agência de sites.",
    body: `
<h2>O problema</h2>
<p>Uma resposta plausível não é uma resposta verificada. O modelo devolve um texto bem escrito mesmo quando inventou o conteúdo, e quem lê com pressa aprova. Por isso, em cada fluxo com IA, faço a mesma pergunta antes de escrever código: que prova essa saída precisa ter para virar ação, e quem dá essa prova?</p>
<p>A resposta quase sempre combina quatro peças. Nem todo fluxo usa as quatro, mas nenhum fluxo em produção fica sem nenhuma.</p>
<dl class="pairs">
  <div><dt>Contrato</dt><dd>A saída tem formato fixo, validado por schema (Zod). JSON que não passa no schema não entra no sistema, por mais convincente que pareça.</dd></div>
  <div><dt>Âncora</dt><dd>Cada item extraído traz o trecho de origem de onde saiu. Quem revisa confere em segundos, sem reler ou reouvir tudo.</dd></div>
  <div><dt>Limiar de confiança</dt><dd>Abaixo de um valor mínimo, a saída nem chega a ser proposta.</dd></div>
  <div><dt>Portão humano</dt><dd>Uma pessoa aprova antes do efeito externo. O modelo propõe, e a decisão fica com alguém que responde por ela.</dd></div>
</dl>

<h2>Gravador de reuniões: do áudio à tarefa aprovada</h2>
<p class="flow-label">o caminho de um compromisso</p>
<ol class="flow" aria-label="Fluxo do gravador de reuniões">
  <li><span>Áudio em partes, com confirmação</span></li>
  <li><span>Transcrição em streaming</span></li>
  <li><span>Versão final com diarização</span></li>
  <li><span>Revisão por um segundo modelo</span></li>
  <li><span>Agente a cada 45 s</span></li>
  <li class="mine"><span>Aprovação de uma pessoa</span></li>
  <li><span>Tarefa no ClickUp</span></li>
</ol>
<p class="flow-legend"><i aria-hidden="true"></i>decisão humana</p>
<p>A primeira prova não tem nada de IA: é garantir que o áudio chegou. O gravador é um PWA local-first que envia o áudio em partes, e cada parte tem confirmação de recebimento (ACK). Um pedaço de áudio perdido vira um compromisso que some sem aviso, e nenhum modelo recupera o que não recebeu.</p>
<p>A transcrição sai em streaming (Gemini Live) durante a reunião e, no fim, numa versão final com diarização, que separa quem falou o quê. Um segundo modelo revisa essa transcrição contra uma base de conhecimento. Nomes e termos próprios da empresa são justamente onde um modelo genérico costuma errar.</p>
<p>A cada 45 segundos, um agente lê o trecho novo e procura compromissos assumidos na conversa. Cada compromisso sai como JSON validado por Zod, com o trecho da transcrição de onde veio e um nível de confiança. Abaixo do limiar, ele não é proposto. Acima, vai para uma pessoa, e só vira tarefa no ClickUp depois que ela aprova.</p>
<p>A âncora é o que torna essa aprovação rápida e honesta. Sem o trecho, quem aprova precisa confiar na paráfrase do modelo ou voltar ao áudio. Com o trecho, a pergunta fica simples: o que está escrito aqui sustenta essa tarefa?</p>

<h2>Escolher modelo por benchmark</h2>
<p>O gravador fala com os modelos por adapters, e trocar Claude por Gemini é uma mudança de variável. Isso parece detalhe de arquitetura, mas é o que torna a avaliação útil: se trocar de modelo custasse uma reescrita, o resultado do benchmark viraria um relatório na gaveta.</p>
<p>A troca de modelo por benchmark levou a taxa de erro de palavras (WER) de 13,4% para 7,6%. Em termos práticos, saiu de cerca de uma palavra errada a cada sete ou oito para cerca de uma a cada treze. A queda relativa é de mais ou menos 43%. Como a transcrição alimenta o agente de compromissos, cada palavra trocada a menos é uma chance a menos de o agente ancorar uma tarefa num trecho errado.</p>
<p>Nos outros fluxos de IA vale a mesma regra: nada fica preso a um provedor (Claude, Gemini e GPT via Vertex AI e OpenRouter), o custo de cada chamada é medido e o modelo é escolhido por avaliação.</p>

<h2>Admissão digital: o caminho barato primeiro</h2>
<p>Na admissão digital, a leitura de documentos usa primeiro o texto do próprio PDF, quando ele existe. Esse texto é exato e não custa uma chamada de modelo. Só quando o PDF não tem texto aproveitável a leitura recorre a modelos de visão, numa cadeia com fallback via OpenRouter.</p>
<p>A extração é estruturada por tipo de documento, e a normalização é determinística: formato de data, de número e de nome é resolvido por código, não pelo modelo. A mesma entrada gera sempre a mesma saída nessa etapa, o que facilita testar e explicar. Depois vem o cruzamento de identidade.</p>
<p>Os modelos foram comparados às cegas antes da escolha. Na avaliação cega, quem julga a saída não sabe qual modelo a gerou. Sem isso, a preferência por um provedor conhecido entra na nota sem ninguém perceber.</p>

<h2>Portaria: o formato como segunda opinião</h2>
<p>Na portaria, a leitura de placa usa visão (Claude no Vertex AI). Três coisas seguram a leitura antes de ela valer: um regex confere se o texto tem formato de placa, a confiança precisa passar de um mínimo e uma pessoa confirma. O regex é barato e não discute: uma leitura que não tem formato de placa não é placa, por mais segura que o modelo esteja.</p>

<h2>Vell: quem constrói não revisa</h2>
<p>Na Vell, cada prévia de site passa pelo mesmo fluxo, feito por um time de agentes de IA com quatro pontos em que eu decido.</p>
<p class="flow-label">o fluxo de uma prévia</p>
<ol class="flow" aria-label="Fluxo de uma prévia da Vell">
  <li><span>Pesquisa e dossiê</span></li>
  <li class="mine"><span>Alvo e direção</span></li>
  <li><span>Construção</span></li>
  <li class="mine"><span>Rascunho</span></li>
  <li><span>QA automático</span></li>
  <li><span>Revisão independente</span></li>
  <li class="mine"><span>Versão final</span></li>
  <li><span>Publicação</span></li>
  <li class="mine"><span>Envio</span></li>
</ol>
<p class="flow-legend"><i aria-hidden="true"></i>decisão minha</p>
<p>Os agentes têm papéis separados, porque quem constrói não revisa. Um agente que revisa o próprio trabalho tende a repetir os pontos cegos que teve ao fazer. O revisor dá nota por critério e só aprova quando todos ficam em 8,5 ou mais. Uma média esconde um critério ruim atrás de dois bons, e a nota por critério não deixa.</p>
<p>O que dá para medir não fica na opinião de ninguém. O QA automático reprova sozinho a prévia que não passa em texto de 16 px, alvos de toque de 44 px, contraste AA e LCP abaixo de 2,5 s.</p>
<p>Nada é inventado: preço, nota, depoimento, telefone e horário só entram com fonte. É a mesma ideia da âncora do gravador, aplicada ao conteúdo de um site.</p>
<p>Os quatro portões ficam onde um erro sai caro: a direção, o rascunho, a versão final e o envio para alguém de fora. As regras ficam num arquivo único que todos os agentes leem antes de começar, e cada reprovação minha vira uma linha nova nesse arquivo. Até 12/11/2026 foram 12 prévias. Elas são compartilhadas por link e usam noindex para não entrar nos resultados de busca.</p>

<h2>O que essas provas não garantem</h2>
<p>A âncora prova que o trecho existe. Não prova que a interpretação está certa, e é por isso que ainda existe uma pessoa no fim do fluxo.</p>
<p>A confiança que o modelo informa não é a probabilidade de acerto. Um limiar só funciona depois de conferido contra casos reais, e precisa ser revisto quando o modelo muda.</p>
<p>Um benchmark vale para o material em que foi medido. Outro tipo de reunião, outro microfone ou outro sotaque pedem uma nova medição antes de confiar no número.</p>
<p>E o portão humano cansa. Se tudo pede aprovação, a aprovação vira um clique automático. Por isso ele fica nos pontos em que o erro custa caro, e o resto é barrado antes por contrato, regex, limiar ou QA.</p>
`,
    sources:
      "Os fatos do EnviaMind estão no meu perfil público do LinkedIn (novembro de 2026), sem dado de cliente nem detalhe interno da Enviagora. Os da Vell vêm dos documentos do projeto, os mesmos do caso da Vell neste portfólio. As contas sobre o WER foram feitas a partir dos dois números publicados.",
  },

  en: {
    title: "AI in production with proof: anchors, benchmarks and human gates",
    description:
      "How I make a model's output turn into an action only with proof: a Zod contract, an anchor to the source excerpt, a confidence threshold, benchmarks and human approval, at EnviaMind and at Vell.",
    ogDescription:
      "A contract, an anchor to the source excerpt, a confidence threshold, benchmarks and human approval: what a model's output needs before it becomes an action.",
    date: "November 2026",
    isoDate: "2026-11-27",
    lead:
      "A language model is wrong with the same confidence it has when it's right. In production, the mistake doesn't stay in a chat window: it becomes a ClickUp task, an onboarding record, a plate reading put in front of the gatehouse staff or a website with the wrong phone number. This piece collects what I use so a model's output only becomes an action with proof, at EnviaMind, at Enviagora, and at Vell, my website studio.",
    body: `
<h2>The problem</h2>
<p>A plausible answer isn't a verified answer. A model returns well-written text even when it made the content up, and someone reading in a hurry approves it. So for every AI flow, I ask the same question before writing code: what proof does this output need before it becomes an action, and who provides that proof?</p>
<p>The answer almost always combines four pieces. Not every flow uses all four, but no flow in production goes without any of them.</p>
<dl class="pairs">
  <div><dt>Contract</dt><dd>The output has a fixed shape, validated by a schema (Zod). JSON that fails the schema doesn't get into the system, however convincing it looks.</dd></div>
  <div><dt>Anchor</dt><dd>Each extracted item carries the source excerpt it came from. The reviewer checks it in seconds, without rereading or relistening to everything.</dd></div>
  <div><dt>Confidence threshold</dt><dd>Below a minimum value, the output isn't even proposed.</dd></div>
  <div><dt>Human gate</dt><dd>A person approves before any external effect. The model proposes, and the decision stays with someone accountable for it.</dd></div>
</dl>

<h2>Meeting recorder: from audio to an approved task</h2>
<p class="flow-label">the path of a commitment</p>
<ol class="flow" aria-label="Meeting recorder flow">
  <li><span>Audio in chunks, with ACK</span></li>
  <li><span>Streaming transcription</span></li>
  <li><span>Final pass with diarization</span></li>
  <li><span>Review by a second model</span></li>
  <li><span>Agent every 45 s</span></li>
  <li class="mine"><span>A person approves</span></li>
  <li><span>ClickUp task</span></li>
</ol>
<p class="flow-legend"><i aria-hidden="true"></i>human decision</p>
<p>The first proof has nothing to do with AI: making sure the audio arrived. The recorder is a local-first PWA that uploads audio in chunks, and each chunk gets an acknowledgment (ACK). A lost chunk of audio becomes a commitment that silently disappears, and no model can recover what it never received.</p>
<p>Transcription streams during the meeting (Gemini Live) and ends with a final pass with diarization, which separates who said what. A second model reviews that transcript against a knowledge base. In-house names and terms are exactly where a general-purpose model tends to slip.</p>
<p>Every 45 seconds, an agent reads the new part and looks for commitments people made in the conversation. Each commitment comes out as Zod-validated JSON, with the transcript excerpt it came from and a confidence level. Below the threshold, it isn't proposed. Above it, it goes to a person, and it only becomes a ClickUp task once that person approves.</p>
<p>The anchor is what makes that approval quick and honest. Without the excerpt, the approver has to trust the model's paraphrase or go back to the audio. With it, the question is simple: does what's written here support this task?</p>

<h2>Picking a model by benchmark</h2>
<p>The recorder talks to models through adapters, and swapping Claude for Gemini is a config change. It sounds like an architecture detail, but it's what makes evaluation useful: if switching models meant a rewrite, the benchmark result would end up as a report nobody acts on.</p>
<p>Switching models by benchmark took the word error rate (WER) from 13.4% to 7.6%. In practice, that's going from roughly one wrong word in every seven or eight to roughly one in thirteen, a relative drop of about 43%. Since the transcript feeds the commitments agent, every word it gets right is one less chance of the agent anchoring a task to the wrong excerpt.</p>
<p>The other AI flows follow the same rule: nothing is locked to one provider (Claude, Gemini and GPT via Vertex AI and OpenRouter), the cost of every call is tracked, and models are picked by evaluation.</p>

<h2>Digital onboarding: the cheap path first</h2>
<p>In digital onboarding, document reading first uses the PDF's own text, when there is one. That text is exact and doesn't cost a model call. Only when the PDF has no usable text does the reading fall back to vision models, in a chain with fallback via OpenRouter.</p>
<p>Extraction is structured per document type, and normalization is deterministic: date, number and name formats are handled by code, not by the model. The same input always produces the same output at that step, which makes it easier to test and to explain. Then comes the identity cross-check.</p>
<p>The models were compared blind before the choice was made. In a blind evaluation, whoever judges an output doesn't know which model produced it. Without that, a preference for a familiar provider slips into the score unnoticed.</p>

<h2>Gatehouse: the format as a second opinion</h2>
<p>At the gatehouse, license plate reading uses vision (Claude on Vertex AI). Three things hold a reading back before it counts: a regex checks that the text has the shape of a plate, the confidence has to clear a minimum, and a person confirms. The regex is cheap and doesn't argue: a reading that doesn't look like a plate isn't a plate, however sure the model is.</p>

<h2>Vell: whoever builds doesn't review</h2>
<p>At Vell, every website preview goes through the same flow, run by a team of AI agents with four points where I decide.</p>
<p class="flow-label">the flow of a preview</p>
<ol class="flow" aria-label="Flow of a Vell preview">
  <li><span>Research and dossier</span></li>
  <li class="mine"><span>Target and direction</span></li>
  <li><span>Build</span></li>
  <li class="mine"><span>Draft</span></li>
  <li><span>Automated QA</span></li>
  <li><span>Independent review</span></li>
  <li class="mine"><span>Final version</span></li>
  <li><span>Publishing</span></li>
  <li class="mine"><span>Sending</span></li>
</ol>
<p class="flow-legend"><i aria-hidden="true"></i>my decision</p>
<p>The agents have separate roles, because whoever builds doesn't review. An agent reviewing its own work tends to repeat the blind spots it had while making it. The reviewer scores each criterion and only approves when all of them are at 8.5 or above. An average hides one bad criterion behind two good ones, and scoring per criterion doesn't let that happen.</p>
<p>Whatever can be measured isn't left to anyone's opinion. Automated QA rejects on its own any preview that fails 16 px text, 44 px touch targets, AA contrast and LCP under 2.5 s.</p>
<p>Nothing is made up: prices, ratings, testimonials, phone numbers and hours only go in with a source. It's the recorder's anchor idea, applied to a website's content.</p>
<p>The four gates sit where a mistake is expensive: the direction, the draft, the final version and sending it to someone outside. The rules live in a single file every agent reads before starting, and each of my rejections becomes a new line in it. There were 12 previews up to 11/12/2026. They are shared by link and use noindex to stay out of search results.</p>

<h2>What these proofs don't guarantee</h2>
<p>The anchor proves the excerpt exists. It doesn't prove the interpretation is right, which is why there's still a person at the end of the flow.</p>
<p>The confidence a model reports isn't the probability that it's correct. A threshold only works once it's been checked against real cases, and it needs revisiting when the model changes.</p>
<p>A benchmark holds for the material it was measured on. Another kind of meeting, another microphone or another accent calls for a new measurement before trusting the number.</p>
<p>And the human gate gets tired. If everything needs approval, approval becomes a reflex click. That's why it sits at the points where a mistake is expensive, and the rest is stopped earlier by a contract, a regex, a threshold or QA.</p>
`,
    sources:
      "The EnviaMind facts are on my public LinkedIn profile (November 2026), with no client data and no internal Enviagora detail. The Vell facts come from the project's documents, the same ones behind the Vell case in this portfolio. The WER arithmetic is worked out from the two published numbers.",
  },

  es: {
    title: "IA en producción con pruebas: anclas, benchmarks y puntos de aprobación humana",
    description:
      "Cómo hago que la salida de un modelo se convierta en acción solo con pruebas: contrato en Zod, ancla en el fragmento de origen, umbral de confianza, benchmarks y aprobación humana, en EnviaMind y en Vell.",
    ogDescription:
      "Contrato, ancla en el fragmento de origen, umbral de confianza, benchmarks y aprobación humana: lo que necesita la salida de un modelo antes de convertirse en acción.",
    date: "noviembre de 2026",
    isoDate: "2026-11-27",
    lead:
      "Un modelo de lenguaje se equivoca con la misma seguridad con la que acierta. En producción, el error no se queda en una ventana de chat: se convierte en una tarea en ClickUp, en un registro de alta de personal, en una lectura de placa propuesta a la persona del control de acceso o en un sitio web con el teléfono equivocado. Aquí reúno lo que uso para que la salida de un modelo solo se convierta en acción con pruebas, en EnviaMind, en Enviagora, y en Vell, mi agencia de sitios web.",
    body: `
<h2>El problema</h2>
<p>Una respuesta plausible no es una respuesta verificada. El modelo devuelve un texto bien escrito incluso cuando inventó el contenido, y quien lee con prisa lo aprueba. Por eso, en cada flujo con IA, me hago la misma pregunta antes de escribir código: ¿qué prueba necesita esta salida para convertirse en acción, y quién la aporta?</p>
<p>La respuesta casi siempre combina cuatro piezas. No todos los flujos usan las cuatro, pero ningún flujo en producción se queda sin ninguna.</p>
<dl class="pairs">
  <div><dt>Contrato</dt><dd>La salida tiene un formato fijo, validado por un esquema (Zod). Un JSON que no pasa el esquema no entra al sistema, por convincente que parezca.</dd></div>
  <div><dt>Ancla</dt><dd>Cada elemento extraído trae el fragmento de origen del que salió. Quien revisa lo verifica en segundos, sin volver a leer ni a escuchar todo.</dd></div>
  <div><dt>Umbral de confianza</dt><dd>Por debajo de un valor mínimo, la salida ni siquiera se propone.</dd></div>
  <div><dt>Aprobación humana</dt><dd>Una persona aprueba antes de cualquier efecto externo. El modelo propone, y la decisión queda en manos de alguien que responde por ella.</dd></div>
</dl>

<h2>Grabador de reuniones: del audio a la tarea aprobada</h2>
<p class="flow-label">el recorrido de un compromiso</p>
<ol class="flow" aria-label="Flujo del grabador de reuniones">
  <li><span>Audio por partes, con confirmación</span></li>
  <li><span>Transcripción en tiempo real</span></li>
  <li><span>Versión final con diarización</span></li>
  <li><span>Revisión por un segundo modelo</span></li>
  <li><span>Agente cada 45 s</span></li>
  <li class="mine"><span>Aprobación de una persona</span></li>
  <li><span>Tarea en ClickUp</span></li>
</ol>
<p class="flow-legend"><i aria-hidden="true"></i>decisión humana</p>
<p>La primera prueba no tiene nada de IA: asegurar que el audio llegó. El grabador es una PWA que funciona primero en el dispositivo y envía el audio por partes, y cada parte recibe una confirmación de recepción (ACK). Un fragmento de audio perdido se convierte en un compromiso que desaparece sin aviso, y ningún modelo recupera lo que nunca recibió.</p>
<p>La transcripción se genera en tiempo real durante la reunión (Gemini Live) y, al final, en una versión con diarización, que separa quién dijo qué. Un segundo modelo revisa esa transcripción contra una base de conocimiento. Los nombres y términos propios de la empresa son justamente donde un modelo genérico suele equivocarse.</p>
<p>Cada 45 segundos, un agente lee el tramo nuevo y busca compromisos asumidos en la conversación. Cada compromiso sale como JSON validado por Zod, con el fragmento de la transcripción del que salió y un nivel de confianza. Por debajo del umbral, no se propone. Por encima, va a una persona, y solo se convierte en tarea en ClickUp después de que ella lo aprueba.</p>
<p>El ancla es lo que hace que esa aprobación sea rápida y honesta. Sin el fragmento, quien aprueba tiene que confiar en la paráfrasis del modelo o volver al audio. Con el fragmento, la pregunta es sencilla: ¿lo que está escrito aquí respalda esta tarea?</p>

<h2>Elegir modelo por benchmark</h2>
<p>El grabador se comunica con los modelos mediante adaptadores, y cambiar Claude por Gemini es cambiar una variable de configuración. Parece un detalle de arquitectura, pero es lo que vuelve útil la evaluación: si cambiar de modelo costara reescribir código, el resultado del benchmark terminaría como un informe archivado.</p>
<p>Cambiar de modelo por benchmark bajó la tasa de error de palabras (WER) del 13,4 % al 7,6 %. En la práctica, se pasó de más o menos una palabra equivocada cada siete u ocho a más o menos una cada trece, una caída relativa de cerca del 43 %. Como la transcripción alimenta al agente de compromisos, cada palabra bien transcrita es una oportunidad menos de que el agente ancle una tarea en el fragmento equivocado.</p>
<p>En los demás flujos con IA rige la misma regla: nada queda atado a un solo proveedor (Claude, Gemini y GPT vía Vertex AI y OpenRouter), se mide el costo de cada llamada y el modelo se elige por evaluación.</p>

<h2>Alta digital de personal: primero el camino barato</h2>
<p>En el alta digital, la lectura de documentos usa primero el texto del propio PDF, cuando existe. Ese texto es exacto y no cuesta una llamada al modelo. Solo cuando el PDF no tiene texto aprovechable, la lectura recurre a modelos de visión, en una cadena con respaldo vía OpenRouter.</p>
<p>La extracción está estructurada por tipo de documento, y la normalización es determinista: los formatos de fecha, número y nombre los resuelve el código, no el modelo. La misma entrada produce siempre la misma salida en esa etapa, lo que facilita probarla y explicarla. Después viene el cruce de identidad.</p>
<p>Los modelos se compararon a ciegas antes de elegir. En una evaluación a ciegas, quien juzga una salida no sabe qué modelo la generó. Sin eso, la preferencia por un proveedor conocido se cuela en la nota sin que nadie lo note.</p>

<h2>Control de acceso: el formato como segunda opinión</h2>
<p>En el control de acceso, la lectura de placas usa visión (Claude en Vertex AI). Tres cosas frenan la lectura antes de que valga: una expresión regular verifica que el texto tenga formato de placa, la confianza tiene que superar un mínimo y una persona confirma. La expresión regular es barata y no discute: una lectura sin formato de placa no es una placa, por seguro que esté el modelo.</p>

<h2>Vell: quien construye no revisa</h2>
<p>En Vell, cada vista previa de sitio pasa por el mismo flujo, a cargo de un equipo de agentes de IA, con cuatro puntos en los que decido yo.</p>
<p class="flow-label">el flujo de una vista previa</p>
<ol class="flow" aria-label="Flujo de una vista previa de Vell">
  <li><span>Investigación y dossier</span></li>
  <li class="mine"><span>Objetivo y dirección</span></li>
  <li><span>Construcción</span></li>
  <li class="mine"><span>Borrador</span></li>
  <li><span>QA automático</span></li>
  <li><span>Revisión independiente</span></li>
  <li class="mine"><span>Versión final</span></li>
  <li><span>Publicación</span></li>
  <li class="mine"><span>Envío</span></li>
</ol>
<p class="flow-legend"><i aria-hidden="true"></i>decisión mía</p>
<p>Los agentes tienen roles separados, porque quien construye no revisa. Un agente que revisa su propio trabajo tiende a repetir los puntos ciegos que tuvo al hacerlo. El revisor califica cada criterio y solo aprueba cuando todos están en 8,5 o más. Un promedio esconde un criterio malo detrás de dos buenos, y la calificación por criterio no lo permite.</p>
<p>Lo que se puede medir no depende de la opinión de nadie. El QA automático rechaza por sí solo la vista previa que no cumpla texto de 16 px, áreas táctiles de 44 px, contraste AA y LCP por debajo de 2,5 s.</p>
<p>Nada se inventa: precios, calificaciones, testimonios, teléfonos y horarios solo entran con fuente. Es la misma idea del ancla del grabador, aplicada al contenido de un sitio.</p>
<p>Los cuatro puntos de aprobación están donde un error sale caro: la dirección, el borrador, la versión final y el envío a alguien externo. Las reglas están en un único archivo que todos los agentes leen antes de empezar, y cada rechazo mío se convierte en una línea nueva de ese archivo. Hasta el 12/11/2026 hubo 12 vistas previas. Se comparten por enlace y usan noindex para no aparecer en los resultados de búsqueda.</p>

<h2>Lo que estas pruebas no garantizan</h2>
<p>El ancla prueba que el fragmento existe. No prueba que la interpretación sea correcta, y por eso todavía hay una persona al final del flujo.</p>
<p>La confianza que informa el modelo no es la probabilidad de acierto. Un umbral solo funciona después de contrastarlo con casos reales, y hay que revisarlo cuando cambia el modelo.</p>
<p>Un benchmark vale para el material con el que se midió. Otro tipo de reunión, otro micrófono u otro acento piden una nueva medición antes de confiar en el número.</p>
<p>Y la aprobación humana pierde eficacia si se exige para todo: aprobar se vuelve un clic automático. Por eso está en los puntos donde el error sale caro, y lo demás se frena antes con un contrato, una expresión regular, un umbral o el QA.</p>
`,
    sources:
      "Los datos de EnviaMind están en mi perfil público de LinkedIn (noviembre de 2026), sin datos de clientes ni detalles internos de Enviagora. Los de Vell vienen de los documentos del proyecto, los mismos del caso de Vell en este portafolio. Las cuentas sobre el WER se hicieron a partir de los dos números publicados.",
  },
}
