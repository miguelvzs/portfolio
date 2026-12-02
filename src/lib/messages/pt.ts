// Fontes, e nada além delas:
// - linkedin-2026-11.md (Sobre, Experiência na Enviagora, base industrial, stack, hackathon, Morada);
// - o próprio site de outubro (9383801): frase da capa, títulos, MV Financing, Radar, papel no Quebra-Gelo;
// - README público de miguelvzs/validador-registros-tabulares (5 de 10 recuperados, menos de 1 s, 13 verificações);
// - documentos do Morada, da Vell e do Studoo, já levantados em Shared/portfolio (conteúdo aprovado como fonte);
// - respostas do Miguel em 12/11/2026: decisão do Quebra-Gelo, "12 prévias" da Vell, cargos na indústria, Radar,
//   e a volta de Cortex, Modus, ELOS, IFSP, SAGA e OBA (sem datas, que só voltam com fonte);
// - SPEC-RODADA.md (27/11/2026): Morada e Studoo em beta, Media Ops Hub e etiquetas de status fora,
//   tela do site público da Vell (velldigital.vercel.app, capturada em 27/11/2026);
// - rodada-projetos-destaque (02/12/2026): COPY-PROJETOS-PT-EN-ES.md (Marca Pessoal; Quebra-Gelo na Versão B,
//   ancorada no repositório devday-hackathon) e ativos/MANIFEST-ATIVOS.md (Criativo Pessoal), com os alts
//   conferidos contra cada captura.
import type { AiProjectCopy, ArcKey, CaseCopy, ExperienceCopy, NoteCopy, ProductCopy, SkillId } from "@/lib/copy-types"
import type { ReasonCode } from "@/lib/validator"
import { firstFoldPt } from "@/lib/messages/first-fold"

export const pt = {
  ...firstFoldPt,
  about: {
    eyebrow: "Sobre",
    title: "O que faço hoje e de onde venho",
    paragraphs: [
      "Sou desenvolvedor full stack na Enviagora. Lá, uso o Google Cloud com Terraform em todos os projetos e faço parte do time que constrói o EnviaMind, a plataforma única que reúne RH, operação, portaria, financeiro e diretoria.",
      "Em IA, construo fluxos feitos para produção. O que o modelo extrai passa por validação, limiar de confiança ou aprovação de uma pessoa antes de virar ação. Não fico preso a um provedor (Claude, Gemini e GPT via Vertex AI e OpenRouter), meço o custo de cada chamada e escolho o modelo por avaliação.",
      "Antes do software, passei pela indústria: técnico em Desenvolvimento de Sistemas pelo SENAI, desenho técnico mecânico, manutenção eletromecânica e passagens por Panasonic, Hutchinson e P&D na Soft Film. Hoje curso Análise e Desenvolvimento de Sistemas no IFSP.",
      "Fora do trabalho, tenho dois produtos em beta: o Morada, app para imigrantes que construí do app ao deploy, e o Studoo, app de estudos com IA feito com o time Ponto e Vírgula, do qual faço parte.",
    ],
    stackLabel: "Stack",
    stack:
      "TypeScript, Node.js, React, Next.js, Fastify, PostgreSQL, Prisma, Zod, Python, Google Cloud, Terraform, Docker, GitHub Actions, Vertex AI e AI SDK.",
  },
  experience: {
    moreLabel: "mais detalhes",
    eyebrow: "Experiência",
    title: "Onde já botei a mão",
    items: [
      {
        period: "atual",
        role: "Desenvolvedor Full Stack",
        org: "Enviagora",
        desc: "Construo e levo à produção os sistemas internos da empresa, da infraestrutura aos fluxos com IA.",
        highlights: [
          "Conduzi a migração do Hub de RH para o Google Cloud: ensaio completo em QA, validação por contagem e checksum e um cutover de cerca de 45 minutos, com rollback pronto.",
          "No gravador de reuniões, um agente lê a transcrição a cada 45 s e propõe compromissos, cada um ancorado no trecho de onde saiu. Só viram tarefa no ClickUp depois que uma pessoa aprova. A troca de modelo por benchmark levou o erro de palavras de 13,4% para 7,6%.",
          "Na admissão digital, a leitura de documentos usa o texto do PDF e recorre a modelos de visão só quando precisa; os modelos foram comparados às cegas antes da escolha.",
        ],
        more: [
          "Plataforma no Google Cloud via Terraform: Cloud Run, Cloud SQL com IP privado, Secret Manager, Load Balancer e Cloud DNS. CI/CD no GitHub Actions com Workload Identity Federation, secret scanning e deploy em produção só com aprovação. Monorepo com cerca de 20 sistemas importados com histórico.",
          "Dados em PostgreSQL por camadas (raw, trusted e refined) em cada setor, chave universal de pessoa, RLS, RBAC calculado no servidor e outbox para as integrações com ClickUp e ZapSign.",
          "Gravador de reuniões: PWA local-first que envia o áudio em partes, com confirmação de recebimento e sem perda de áudio; transcrição em streaming (Gemini Live) e final com diarização; um segundo modelo revisa contra uma base de conhecimento.",
          "Admissão digital: extração por tipo de documento, normalização determinística e cruzamento de identidade, com fallback via OpenRouter.",
          "Portaria: leitura de placa por visão (Claude no Vertex AI), com confiança mínima e confirmação humana.",
          "Auditoria 5S: app mobile com câmera e QR Code, nota calculada no servidor e antifraude.",
        ],
      },
      {
        role: "Assistente de P&D",
        org: "Soft Film",
        desc: "Pesquisa e desenvolvimento em ambiente industrial.",
      },
      {
        role: "Aprendiz",
        org: "Hutchinson e Panasonic",
        desc: "Primeiras passagens pela indústria, em rotinas administrativas.",
      },
    ] as ExperienceCopy[],
  },
  cases: {
    eyebrow: "Casos",
    title: "Sistemas que projetei e construí",
    subtitle: "Cada caso conta o problema, o que fiz, as decisões técnicas e onde ele está hoje. Nenhum dado de cliente.",
    arcLabels: {
      problema: "O problema",
      fiz: "O que eu fiz",
      fizemos: "O que fizemos",
      decisoes: "As decisões técnicas",
      restricao: "A restrição",
      decisao: "A decisão",
      erro: "O que deu errado",
      fora: "O que ficou de fora",
      resultado: "Resultado e onde está",
    } as Record<ArcKey, string>,
    stepOf: "etapa {n} de {total}",
    flowHint: "Escolha uma etapa para ver o que acontece nela.",
    items: [
      {
        slug: "vell",
        title: "Vell, minha agência de sites",
        intro: "Cada prévia de site passa pelo mesmo fluxo, com um time de agentes de IA e quatro pontos em que eu decido. Nada sai 100% automático.",
        flowLabel: "o fluxo de uma prévia",
        flowStart: 1,
        flow: [
          { label: "Pesquisa e dossiê", note: "A pesquisa monta o dossiê do negócio. Preço, nota, depoimento, telefone e horário só entram com fonte." },
          { label: "Alvo e direção", mine: true, note: "Eu aprovo o alvo e a direção antes de qualquer construção. Um rumo errado aqui se repete em todas as etapas seguintes." },
          { label: "Construção", note: "Um agente constrói a prévia seguindo o arquivo único de regras que todos os agentes leem antes de começar." },
          { label: "Rascunho", mine: true, note: "Eu vejo o rascunho antes do QA e da revisão. Ajustar o rumo aqui sai mais barato do que depois." },
          { label: "QA automático", note: "Reprova sozinho o que não passa em texto de 16 px, alvos de 44 px, contraste AA e LCP abaixo de 2,5 s." },
          { label: "Revisão independente", note: "Outro agente revisa, porque quem constrói não revisa. Ele dá nota por critério e só aprova com todos em 8,5 ou mais." },
          { label: "Versão final", mine: true, note: "Eu aprovo a versão final. Cada reprovação minha vira uma linha nova no arquivo de regras." },
          { label: "Publicação", note: "A prévia é compartilhada por link e usa noindex para não entrar nos resultados de busca." },
          { label: "Envio", mine: true, note: "É o único passo que chega a alguém de fora, e nenhuma prévia sai sem a minha aprovação." },
        ],
        arc: [
          ["problema", "Fazer uma prévia de site sob medida para cada negócio, rápido o bastante para ir no primeiro contato e sem cara de template. No site da Vell, o cliente vê as três versões antes de pagar."],
          ["fiz", "Montei o fluxo de ponta a ponta: pesquisa do negócio, construção da prévia, QA, revisão, publicação e envio, cada etapa com um agente de papel próprio. Escrevo as regras que todos os agentes leem e decido em quatro pontos: alvo e direção, rascunho, versão final e envio."],
          ["decisoes", "Agentes com papéis separados, porque quem constrói não revisa. O revisor dá nota por critério e só aprova com todos em 8,5 ou mais. O QA reprova sozinho o que não passa em texto de 16 px, alvos de 44 px, contraste AA e LCP abaixo de 2,5 s. Nada sai sem mim: nenhuma prévia vai ao ar nem chega a alguém sem a minha aprovação. E nada é inventado: preço, nota, depoimento, telefone e horário só entram com fonte."],
          ["resultado", "12 prévias até agora (12/11/2026). As regras ficam num arquivo único que todos os agentes leem antes de começar, e cada reprovação minha vira uma linha nova. Cada prévia é compartilhada por link e usa noindex para não entrar nos resultados de busca. O site público está em velldigital.com.br."],
        ],
        gallery: {
          label: "Telas do site da Vell",
          shots: [
            {
              tab: "Primeira dobra",
              alt: "Primeira dobra do site público da Vell: o título \"sua presença, no ar, para pousadas.\", o botão \"ver as três versões\" e o preço a partir de R$ 1.497, uma vez.",
              caption: "A primeira dobra do site público da Vell, com a promessa e o preço de partida.",
            },
            {
              tab: "As três versões",
              alt: "Seção das três versões no site da Vell: nicho por R$ 1.497, intermediária por R$ 2.697 e máxima por R$ 3.997, cada uma paga uma vez e com prazo de entrega, ao lado da prévia da versão nicho num empreendimento fictício, a Ourela, criado pela própria Vell.",
              caption: "As três versões com preço e prazo, ao lado da prévia de um empreendimento fictício criado pela Vell.",
            },
            {
              tab: "Como funciona",
              alt: "Seção Como funciona do site da Vell: o título \"você vê o seu site pronto antes de pagar.\" e cinco etapas, conversa, pesquisa, três versões, revisão e no ar, com a nota de que quem faz o site é o Miguel Vaz e nada vai ao ar sem o ok do cliente.",
              caption: "O processo em cinco etapas, da conversa ao site no ar: o cliente vê o site pronto antes de pagar.",
            },
          ],
        },
        link: {
          href: "https://velldigital.com.br",
          label: "site da Vell",
        },
      },
      {
        slug: "morada",
        title: "Morada, app para imigrantes",
        intro: "Em beta público. Dinheiro, documentos e prazos para quem mora num país novo. Produto meu: app, API, banco e deploy, em português, espanhol e inglês.",
        flowLabel: "as camadas do app",
        flow: [
          { label: "App · Expo", note: "App nativo. Na v1, optei por ele para os lembretes de prazo e o uso com o app fechado, e a versão web ficou de fora." },
          { label: "Cache · TanStack Query", note: "Guarda a última leitura: com rede ruim, o app mostra o que já tinha recebido." },
          { label: "Contrato · Zod", note: "O mesmo schema valida o formulário no app e de novo na API." },
          { label: "API · Next.js", note: "Saldo, totais e status são calculados só aqui, para a tela inicial, as finanças, o relatório e o PDF sempre baterem." },
          { label: "Banco · PostgreSQL", note: "O app só acessa o banco pela API e não carrega segredos de banco no aparelho." },
        ],
        arc: [
          ["problema", "Quem chega a um país novo usa o celular na rua, muitas vezes com uma mão e com dados móveis limitados. Precisa saber quanto ganhou e gastou, quem ainda deve e qual prazo de documento vence."],
          ["fiz", "Construí o Morada do app ao deploy: o app nativo em Expo, a API em Next.js, o banco em PostgreSQL e as três línguas. O app registra o que entra e o que sai, separa o que é real do que está a receber ou a pagar, e guarda uma Jornada de documentos, com o próximo passo, o prazo e o que costuma ser pedido em cada trâmite."],
          ["decisoes", "Saldo, totais e status são calculados só no servidor, para a tela inicial, as finanças, o relatório e o PDF sempre baterem. O saldo mostra só o que é real: o que está a receber ou a pagar nunca entra nele. O mesmo schema Zod valida o formulário no app e de novo na API. O app acessa o PostgreSQL só pela API, sem carregar segredos de banco no aparelho; com rede ruim, mostra a última leitura."],
          ["fora", "Uma versão web na v1: para os lembretes de prazo e o uso com o app fechado, optei pelo app nativo. O login só por código no e-mail virou senha, para entrar todo dia sem abrir o e-mail. E no dia da contratação o servidor da UE estava esgotado: escolhi o Canadá e aceitei cerca de 100 ms a mais por chamada."],
          ["resultado", "Beta público aberto em getmorada.app/beta, com build no TestFlight desde 26/10/2026 e os primeiros testadores de fora já cadastrados. A API passa de 1.100 testes."],
        ],
        gallery: {
          label: "Telas do app Morada, com dados fictícios",
          shots: [
            {
              tab: "Saldo real",
              alt: "Tela inicial do Morada: saudação para Ana em Valência, saldo de € 682,60 com o equivalente de R$ 4.330,07 e a cotação usada, os botões Recebi e Gastei e um campo para escrever um lançamento, como \"recebi 80 da Maria\".",
              caption: "O saldo em euros com o equivalente em reais e a cotação usada. O que está a receber ou a pagar não entra nele.",
            },
            {
              tab: "Jornada",
              alt: "Tela Minha Jornada do Morada para a Espanha: progresso de 3 de 22 etapas (13%), em três fases, Chegar, Se estabelecer e Ficar, e o cartão do próximo passo, o NIE, em 6 dias, com a lista do que costuma ser pedido: passaporte válido e cópia, formulário EX-15 e pagamento da taxa.",
              caption: "A Jornada do NIE na Espanha: 3 de 22 etapas, o próximo passo com prazo e o que costuma ser pedido.",
            },
            {
              tab: "Finanças",
              alt: "Tela Finanças do Morada em outubro de 2026: sobraram € 107,60, entraram € 625,00 e saíram € 517,40, com a variação sobre setembro e um gráfico de barras com o resultado de maio a outubro.",
              caption: "O resumo de outubro: quanto sobrou, o que entrou, o que saiu e o resultado mês a mês. Dados fictícios; o app está em português.",
            },
          ],
        },
        link: {
          href: "https://getmorada.app/beta",
          label: "getmorada.app/beta",
        },
      },
      {
        slug: "studoo",
        title: "Studoo, app de estudos com IA",
        intro: "Em beta na web, no Android e no iPhone. Feito com o time Ponto e Vírgula, com Julio Akamine.",
        flowLabel: "o caminho de uma lição",
        flow: [
          {
            label: "Material ou assunto",
            note: "Foto do caderno, PDF, DOCX, CSV ou só um assunto. A trilha se monta na tela, lição por lição, e pode ser cancelada sem salvar nada.",
          },
          {
            label: "Trilha com citação de página",
            note: "Cada lição feita do material mostra o trecho literal e a página de origem. O servidor procura o trecho na página e avisa quando não o localiza.",
          },
          {
            label: "Ponte de 3 passos no erro",
            note: "A IA acha onde o raciocínio desviou e monta três passos: outro caminho, um exemplo novo e um desafio. Depois, o estudante volta ao exercício.",
          },
          {
            label: "Ensine ao Stu",
            note: "Por texto, por gravação de até 60 segundos ou em conversa de voz. O retorno vem em quatro partes: o que fez sentido, o que revisar, uma pergunta para levar a ideia adiante e o próximo passo.",
          },
        ],
        arc: [
          ["problema", "Quem estuda sozinho, sobretudo pelo celular, encontra vídeo e PDF de sobra, mas trava na hora de fazer. O gabarito diz que errou e não diz onde o raciocínio desviou. O que essa pessoa tem à mão é o caderno, a apostila e o telefone: no Brasil, 87% dos usuários de internet das classes D e E acessam só pelo celular (TIC Domicílios 2025)."],
          ["fizemos", "O estudante escreve um assunto ou envia a foto do caderno, um PDF, um DOCX ou um CSV, e recebe uma trilha de lições curtas com exercícios. Cada lição feita do material mostra o trecho literal e a página de onde saiu. Quando ele erra, a IA localiza onde o raciocínio desviou e monta uma Ponte de 3 passos: outro caminho para entender a ideia, um exemplo novo e um desafio. Depois ele volta ao exercício. No fim da lição, explica o que entendeu ao Stu, por texto ou voz, e recebe um retorno em quatro partes: o que fez sentido, o que revisar, uma pergunta para levar a ideia adiante e o próximo passo."],
          ["decisoes", "A IA sugere, mas não decide: nada do que ela gera entra sem controle explícito da pessoa. O servidor procura a citação na página indicada; se não encontra, mostra a página e avisa que o trecho não foi localizado. A IA fica atrás de uma fronteira única no servidor, com saída estruturada e triagem de segurança, e o texto do estudante é tratado como dado, nunca como instrução. Web e app usam o mesmo contrato, e o progresso fica no servidor, para a mesma conta continuar nas três plataformas. O arquivo enviado não é gravado, e o texto lido expira em 24 horas."],
          ["fora", "O app ainda está fora das lojas: no Android a instalação é por APK, e no iPhone pelo TestFlight. A citação prova que o trecho existe no material, não que a explicação da IA está certa."],
          ["resultado", "Em beta na web, no Android (7 ou mais novo) e no iPhone. É grátis, em português e abre sem cadastro. O CI roda 1.587 testes automatizados, sem falhas (execução de 29/11/2026, commit cfe19cf). Numa medição na produção em 30/11/2026, 21 de 22 lições geradas de materiais enviados citaram um trecho que o servidor localizou na página indicada. A amostra é pequena: 6 materiais em DOCX, escritos por nós, em uma execução."],
        ],
        gallery: {
          label: "Telas do Studoo na web",
          shots: [
            {
              tab: "Mapa da trilha",
              alt: "Tela do mapa da trilha do Studoo na web: um caminho curvo de lições numeradas, com a lição 1 concluída, o contador 1 de 6 lições e o cartão da lição 2 com o botão Começar.",
              caption: "O mapa da trilha: lições em sequência, progresso salvo e a próxima lição pronta para começar.",
            },
            {
              tab: "Ponte de 3 passos",
              alt: "Tela de reforço do Studoo, Outro jeito de entender: após uma resposta errada num exercício de desenho em perspectiva, a ponte de três passos entre Onde travou e Exercício, com o passo 1, Outro caminho, e o botão Ver exemplo.",
              caption: "A ponte depois de um erro: três passos por outro caminho, com a volta ao exercício.",
            },
            {
              tab: "Ensine ao Stu",
              alt: "Tela Ensine ao Stu do Studoo: o retorno em quatro cartões, O que fez sentido, com três acertos marcados, O que revisar, Leve a ideia adiante e Próximo passo, e o botão Ir para a prática.",
              caption: "O retorno do Ensine ao Stu em quatro partes: o que fez sentido, o que revisar, uma ideia para levar adiante e o próximo passo.",
            },
          ],
        },
      },
      {
        slug: "quebra-gelo",
        title: "Quebra-Gelo, 1º lugar num hackathon da OpenAI",
        intro: "Hackathon OpenAI DevDay Exchange Community, em São Paulo, organizado pelos OpenAI Codex Ambassadors. Feito em dupla com Julio Akamine.",
        flowLabel: "o ciclo do jogo",
        flow: [
          {
            label: "Pet em 5 telas",
            note: "O pet é montado em cinco telas curtas: espécie, acessório, área, o que a pessoa procura e com o que pode ajudar. Sem foto e sem cadastro longo.",
          },
          {
            label: "Encontro real (QR / código)",
            note: "A missão pede alguém de verdade. A outra pessoa lê o QR ou digita o código de 4 letras do seu pet, e o encontro vale para os dois.",
          },
          {
            label: "Progresso no servidor",
            note: "O servidor registra o encontro para os dois jogadores e salva o progresso capítulo por capítulo.",
          },
          {
            label: "Telão ao vivo do evento",
            note: "A organização acompanha num telão quantas pessoas têm pet, quantos encontros aconteceram e quantas chegaram a um final.",
          },
        ],
        arc: [
          ["problema", "Num evento cheio de gente, a maioria conversa só com quem já conhece. Quem chega sozinho não sabe puxar assunto, e o networking que o evento promete acontece por acaso e não deixa rastro."],
          ["decisao", "O jogo seria sobre o próprio evento, e não sobre uma situação qualquer. A regra: o pet só avança quando você conversa com alguém de verdade ali. O jogador mostra o QR ou o código de 4 letras do seu pet, a outra pessoa lê ou digita, e o encontro vale para os dois."],
          ["fiz", "Desenvolvimento do produto ao deploy, em dupla com Julio Akamine e em um dia."],
          ["decisoes", "O pet é montado em cinco telas curtas, sem foto e sem cadastro longo. O motor do jogo é uma função pura, (estado, ação) → estado, o que permite testar as regras sem navegador. O núcleo roda sem IA, de propósito: a história é autoral, e o jogo funciona mesmo com a rede ruim do evento. O servidor guarda o progresso capítulo por capítulo e alimenta o telão ao vivo. Para o jogo não virar atalho, o encontro é mútuo, há intervalo entre encontros e bloqueio depois de muitos códigos errados."],
          ["resultado", "1º lugar entre 25 equipes. Prêmio da OpenAI: US$ 1.000 em créditos Codex para a equipe e 12 meses de ChatGPT Pro para cada integrante."],
        ],
        gallery: {
          label: "Telas e ciclo do Quebra-Gelo",
          shots: [
            {
              tab: "Mapa e missão",
              alt: "Tela do Quebra-Gelo: mapa 3D em voxel com ilhas numeradas ligadas por um caminho até o palco do evento e, ao lado, o cartão da Missão 1 de 4, Conheça alguém de outra área, com o QR e o código de 4 letras do jogador e um campo para digitar o código da outra pessoa.",
              caption: "O mapa 3D com as ilhas das missões e o cartão da Missão 1: mostrar o próprio código ou digitar o da outra pessoa.",
            },
            {
              tab: "Palco do DevDay",
              alt: "Tela do Quebra-Gelo: o palco do OpenAI DevDay Community Hackathon São Paulo em 3D, com os pets em voxel reunidos sob confetes.",
              caption: "O palco do DevDay no fim da trilha, com os pets reunidos.",
            },
            {
              tab: "O ciclo do jogo",
              alt: "Diagrama de quatro etapas em sequência: o pet montado em cinco telas, o encontro real por QR ou código de 4 letras, o progresso salvo no servidor e o telão ao vivo do evento.",
              caption: "O encontro vale para os dois jogadores, e o telão mostra à organização quantos encontros aconteceram.",
              legends: [
                "Pet em 5 telas",
                "Encontro real (QR / código)",
                "Progresso no servidor",
                "Telão ao vivo",
              ],
            },
          ],
        },
      },
    ] as CaseCopy[],
  },
  process: {
    eyebrow: "Como trabalho",
    title: "Do requisito à produção, sem atalho",
    items: [
      {
        title: "Especificação antes do código",
        desc: "Cada entrega começa por uma especificação e uma primeira fatia com critério de aceite. As decisões ficam registradas em ADRs, e o que ainda não foi decidido fica escrito como aberto, em vez de virar suposição.",
      },
      {
        title: "Quem constrói não revisa",
        desc: "Desenvolvo com agentes (Claude Code, Cursor), e a revisão fica com outro. Na Enviagora, todo PR passa por Vitest, Playwright e revisão. Na Vell, um agente revisor dá nota por critério e só aprova com todos em 8,5 ou mais.",
      },
      {
        title: "Saída de modelo só vira ação com prova",
        desc: "Schema em Zod, trecho de origem, limiar de confiança e aprovação de uma pessoa antes do efeito externo. O modelo é escolhido por benchmark: no gravador de reuniões, o erro de palavras caiu de 13,4% para 7,6%.",
      },
      {
        title: "Produção com caminho de volta",
        desc: "Deploy só com aprovação e sem chave estática; migração com ensaio em QA, contagem e checksum e rollback pronto. No Morada, saldo e totais são calculados só no servidor, e o app não carrega segredo.",
      },
    ],
    explorer: {
      title: "Explore o método por tipo de entrega",
      intro:
        "Escolha o que precisa ser feito. O método indica a menor sequência de skills (instruções reutilizáveis que eu e os agentes seguimos), a prova para avançar e o que trava a passagem.",
      tabsLabel: "Tipos de entrega",
      sequence: "Sequência mínima",
      proof: "Prova para avançar",
      blocks: "O que trava a passagem",
      where: "Onde aparece",
      skills: {
        "especificar-e-planejar": "contratos e primeira fatia com aceite",
        "refatorar-frontend": "base comparável e invariantes",
        "desenhar-jornadas": "ações preservadas e fluxo testável",
        "validar-e-versionar": "duas passadas e veredito com evidência",
        "seguranca-e-integracoes": "fronteiras de acesso e casos de recusa",
        "implantar-e-pilotar": "ambiente, autorização e caminho de volta",
        "coordenar-agentes": "papéis, limites e arquivo de retomada",
      } as Record<SkillId, string>,
      scenarios: [
        {
          id: "frontend",
          tab: "Mudar um frontend que já existe",
          skills: ["refatorar-frontend", "validar-e-versionar"],
          proof:
            "Uma base comparável e as invariantes definidas antes de mexer. Depois, auditoria responsiva comparando antes e depois, e achados reproduzidos com veredito.",
          blocks:
            "Rota ou ação contratada quebrada, conteúdo inacessível, contraste abaixo do acordado ou um check exigido que falhou.",
          where: [
            { text: "Este portfólio: cada mudança é comparada à versão de outubro, nas mesmas larguras.", label: "ler no artigo do método", href: "/artigos/metodo-miguel/" },
            { text: "Vell: o QA reprova sozinho o que não passa em 16 px, 44 px, contraste AA e LCP.", label: "ver o caso da Vell", href: "#vell" },
          ],
        },
        {
          id: "feature",
          tab: "Feature nova ou integração com risco",
          skills: ["especificar-e-planejar", "seguranca-e-integracoes", "desenhar-jornadas"],
          proof:
            "O contrato da primeira fatia com aceite claro, as fronteiras de acesso mapeadas e os casos de recusa testados, sem perder nenhuma ação da jornada.",
          blocks:
            "Implementação que depende de uma decisão aberta, campo exposto a um papel indevido, efeito externo sem autorização ou sugestão não confirmada gravada como fato.",
          where: [
            { text: "EnviaMind: RBAC calculado no servidor, RLS e outbox para ClickUp e ZapSign; no gravador, tarefa só depois de aprovação.", label: "ler sobre IA com prova", href: "/artigos/ia-em-producao-com-prova/" },
            { text: "Morada: saldo calculado só no servidor, o mesmo schema Zod no app e na API e nenhum segredo no app.", label: "ver o caso do Morada", href: "#morada" },
          ],
        },
        {
          id: "agents",
          tab: "Vários agentes em paralelo",
          skills: ["coordenar-agentes", "validar-e-versionar"],
          proof:
            "Papéis e alçadas separados, revisão independente feita por outro modelo e um arquivo de retomada com versão, checks, bloqueios e próximo passo.",
          blocks:
            "Duas frentes escrevendo no mesmo arquivo sem dono, ação externa atribuída sem alçada ou revisão sem versão definida.",
          where: [
            { text: "Vell: agentes com papéis separados, quem constrói não revisa e quatro pontos de decisão minha.", label: "ver o caso da Vell", href: "#vell" },
            { text: "Este portfólio: um agente constrói, outro de outra família de modelo revisa, e cada fatia fecha com um arquivo de retomada.", label: "ler no artigo do método", href: "/artigos/metodo-miguel/" },
          ],
        },
        {
          id: "release",
          tab: "Subir para produção ou abrir piloto",
          skills: ["implantar-e-pilotar", "validar-e-versionar"],
          proof:
            "Ensaio em homologação ou QA, autorização para promover, conferência da versão que está sendo servida e rollback pronto.",
          blocks:
            "Promoção sem autorização, versão servida diferente da conferida, rota essencial quebrada ou mudança que pode perder dados sem caminho de recuperação.",
          where: [
            { text: "Hub de RH: ensaio completo em QA, contagem e checksum e cutover de cerca de 45 minutos com rollback pronto.", label: "ler o artigo da migração", href: "/artigos/migracao-cloud-run/" },
            { text: "Morada: beta público com build no TestFlight desde 26/10/2026 e os primeiros testadores de fora.", label: "ver o caso do Morada", href: "#morada" },
          ],
        },
      ],
    },
    methodLink: { label: "ler o artigo completo sobre as 9 skills", href: "/artigos/metodo-miguel/" },
  },
  projects: {
    eyebrow: "Projetos",
    title: "O que tenho construído",
    productsHeading: "Produtos",
    productsLead: "Morada e Studoo já estão em beta.",
    aiHeading: "IA & automação",
    openSite: "abrir site",
    viewRepo: "ver repositório",
    tryDemo: "testar aqui embaixo",
    seeCase: "ver caso completo",
    noLink: "sem link público",
    products: {
      morada: {
        description: "App para imigrantes: saldo real, Jornada de documentos e resumo mensal de finanças. Beta público, em português, espanhol e inglês.",
        role: "Produto meu: app, API, banco e deploy.",
        thumbAlt: "Tela inicial do Morada com o saldo em euros e o equivalente em reais.",
      },
      studoo: {
        description: "App de estudos com IA: a foto do caderno vira trilha de lições com citação de página, o erro vira uma ponte de 3 passos e o estudante ensina ao Stu. Em beta na web, no Android e no iPhone.",
        role: "Feito com o time Ponto e Vírgula, com Julio Akamine.",
        thumbAlt: "Mapa da trilha do Studoo, com lições em sequência.",
      },
      vellfinancing: {
        problem: "Planilha de controle financeiro quebra em três pontos: não sincroniza entre dispositivos, não importa o extrato do banco e não sobrevive a um arquivo corrompido.",
        did: "Controle financeiro pessoal em pt-BR: lançamentos, orçamento por categoria, metas e investimentos, com importação de extrato OFX ou CSV, categorização por descrição e deduplicação por hash. Exporta em Excel, PDF e backup em JSON.",
        decision: "Os dados saíram de um blob JSON num KV para tabelas relacionais no PostgreSQL, e toda consulta é escopada pelo usuário do token. O frontend usa scripts clássicos, sem etapa de build, e um teste falha se algum handler referenciado não existir. Custo aceito: sem tree-shaking.",
        result: "30 testes automatizados e CI com lint e testes em todo push. Limites conhecidos: um CSV separado por vírgula com decimal em vírgula só é lido com o delimitador ;, e a edição do mesmo registro em dois dispositivos ao mesmo tempo vale a última gravação.",
        role: "Desenvolvimento completo, do zero.",
        thumbAlt: "Esquema do MV Financing: o extrato importado vira lançamentos, orçamento por categoria, meta e investimentos.",
      },
    } as Record<"morada" | "studoo" | "vellfinancing", ProductCopy>,
    olderHeading: "Projetos anteriores (web)",
    showOlder: "ver projetos anteriores",
    older: {
      cortex: {
        description:
          "Painel administrativo para um buffet tocar o dia a dia: pedidos, eventos e controle da operação em um só lugar.",
        role: "Desenvolvimento front-end e integração dos fluxos operacionais.",
        thumbAlt: "Captura da demo do Cortex, painel administrativo de um buffet.",
      },
      modus: {
        description:
          "Sistema de gestão de manutenção: ordens de serviço, ativos e equipes operacionais reunidos num lugar só.",
        role: "Desenvolvimento front-end e modelagem dos fluxos de manutenção.",
        thumbAlt: "Captura da demo do Modus, sistema de gestão de manutenção.",
      },
      elos: {
        description:
          "Sistema de gestão com cadastro de usuários, endereços e estabelecimentos, mapa interativo via Leaflet e busca de CEP pela API ViaCEP. Dados em LocalStorage.",
        role: "Desenvolvimento front-end completo, do zero.",
        thumbAlt: "Tela inicial do ELOS, com os módulos de usuários, endereços, estabelecimentos e mensagens.",
      },
    } as Record<"cortex" | "modus" | "elos", ProductCopy>,
    ai: {
      "validador-registros-tabulares": {
        description:
          "API que ingere planilhas de pedidos e valida cada registro por regra de negócio, apontando o campo inconsistente. Um agente relê só os pedidos rejeitados e devolve campos estruturados em JSON para recuperar o que dá para deduzir.",
        role: "Back-end, agente de IA e servidor MCP.",
        highlights: [
          "5 de 10 pedidos rejeitados recuperados pelo agente, no lote de exemplo",
          "processamento em menos de 1 s",
          "13 verificações de ponta a ponta, incluindo o MCP via JSON-RPC",
        ],
        diagramSteps: [
          "Planilha de pedidos",
          "API (FastAPI)",
          "Regra de negócio",
          "Agente relê os rejeitados",
          "Registros recuperados",
        ],
        problem: "Planilhas de pedidos chegam com ID vazio ou duplicado, e-mail inválido, total que não confere e prazo vencido.",
        decision: "As regras de negócio rodam sem IA. O agente só vê o que foi rejeitado e só corrige o que dá para deduzir dos outros campos do pedido: cliente, SKU, ID e prazo nunca são inventados. Um servidor MCP expõe as ferramentas a outros agentes.",
        diagramAlt: "Fluxo do validador: planilha de pedidos, API em FastAPI, regra de negócio, agente que relê os rejeitados e registros recuperados.",
      },
      "pipeline-tendencia-conteudo": {
        description:
          "Pipeline que ingere dados de APIs externas, filtra, classifica com um agente de LLM e executa o fluxo completo sem intervenção humana.",
        role: "Pipeline, integração com o agente e deploy.",
        highlights: ["publicado em contêiner na Fly.io"],
        diagramSteps: ["Sinal externo (API)", "Ingestão", "Agente classifica", "Fluxo executado", "Publicação"],
        diagram: {
          alt: "Diagrama de cinco etapas em sequência: APIs externas, ingestão e filtro, classificação por um agente de LLM, execução sem intervenção humana e publicação em contêiner na Fly.io.",
          legends: [
            "APIs externas",
            "Ingestão e filtro",
            "Classificação por um agente de LLM",
            "Execução sem intervenção humana",
            "Publicação em contêiner na Fly.io",
          ],
        },
      },
    } as Record<"validador-registros-tabulares" | "pipeline-tendencia-conteudo", AiProjectCopy>,
  },
  demo: {
    eyebrow: "Roda nesta página",
    title: "Validador de pedidos com agente de IA",
    intro:
      "Edite a planilha de exemplo (dados fictícios), valide pelas regras de negócio e peça para a IA recuperar o que dá. As regras rodam no seu navegador; só os pedidos rejeitados vão para o modelo.",
    editLabel: "Planilha (CSV)",
    validate: "Validar",
    recover: "Recuperar com IA",
    recovering: "Recuperando…",
    reset: "Restaurar exemplo",
    valid: "válidos",
    rejected: "rejeitados",
    recovered: "recuperados pela IA",
    order: "Pedido",
    reasonsCol: "Motivos",
    corrections: "Correções aplicadas",
    noCorrections: "A IA não encontrou correção segura para os pedidos restantes.",
    aiNote:
      "A IA só corrige o que dá para deduzir dos outros campos do pedido. Cliente, SKU, ID e prazo nunca são inventados.",
    unavailable: "A recuperação com IA está desligada neste site por enquanto. A validação pelas regras continua funcionando.",
    rateLimited: "Limite de uso atingido. Tente de novo em alguns minutos.",
    error: "Não foi possível falar com a IA agora.",
    reasons: {
      id_empty: "ID vazio",
      id_dup: "ID duplicado: {value}",
      client_empty: "cliente vazio",
      email: "e-mail inválido",
      qty: "quantidade inválida",
      unit: "valor unitário inválido",
      total: "total não confere",
      deadline: "prazo vencido ou inválido",
      product_empty: "produto vazio",
      sku_empty: "SKU vazio",
    } satisfies Record<ReasonCode, string>,
  },
  notes: {
    eyebrow: "Notas",
    title: "O que eu escrevo sobre o trabalho",
    read: "ler o artigo",
    items: [
      {
        title: "Como migrei o Hub de RH para o Google Cloud",
        summary:
          "Terraform, Cloud SQL com IP privado e deploy sem chave estática. Na virada, ensaio completo em QA, contagem e checksum e um cutover de cerca de 45 minutos com rollback pronto. E o que esse protocolo não prova.",
        href: "/artigos/migracao-cloud-run/",
      },
      {
        title: "IA em produção com prova: âncoras, benchmarks e portões humanos",
        summary:
          "Como a saída de um modelo só vira ação com prova: contrato em Zod, trecho de origem e aprovação humana no gravador de reuniões, o benchmark que levou o erro de palavras de 13,4% para 7,6% e a regra da Vell de que quem constrói não revisa.",
        href: "/artigos/ia-em-producao-com-prova/",
      },
      {
        title: "Método Miguel: 9 skills reutilizáveis entre EnviaMind, Vell e Morada",
        summary:
          "Como escolho a menor combinação útil de métodos para cada entrega, exijo prova para passar de fase e separo o que foi observado do que foi inferido ou decidido, com exemplos públicos dos três projetos.",
        href: "/artigos/metodo-miguel/",
      },
    ] as NoteCopy[],
  },
  credentials: {
    eyebrow: "Formação",
    title: "Formação & prêmios",
    educationHeading: "Formação",
    awardsHeading: "Prêmios",
    education: [
      { title: "Análise e Desenvolvimento de Sistemas", org: "IFSP · cursando" },
      { title: "Técnico em Desenvolvimento de Sistemas", org: "SENAI" },
      { title: "Desenho técnico mecânico e manutenção eletromecânica", org: "base industrial" },
    ],
    awards: [
      {
        year: "2026",
        title: "1º lugar no Hackathon OpenAI DevDay Exchange Community (São Paulo)",
        desc: "Entre 25 equipes, com o Quebra-Gelo, feito em dupla em um dia.",
      },
      {
        year: "2026",
        title: "Embaixador SAGA SENAI, Projetos de Inovação",
        desc: "Único aluno selecionado por desempenho para representar a instituição, apresentar projetos e mentorar outros alunos.",
      },
      {
        title: "Olimpíada Brasileira de Astronomia e Astronáutica",
        desc: "Medalha de ouro e medalha de prata.",
      },
    ] as { year?: string; title: string; desc: string }[],
  },
  contact: {
    eyebrow: "Contato",
    title: "Tem um sistema para levar à produção?",
    body: "Ou um fluxo de IA que precisa de controle antes de virar ação? Me escreva pelo e-mail ou pelo LinkedIn.",
  },
  footer: {
    source: "código-fonte",
  },
}
