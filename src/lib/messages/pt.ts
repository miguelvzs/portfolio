// Fontes, e nada além delas:
// - linkedin-2026-11.md (Sobre, Experiência na Enviagora, base industrial, stack, hackathon, Morada);
// - o próprio site de outubro (9383801): frase da capa, títulos, MV Financing, Radar, papel no Quebra-Gelo;
// - README público de miguelvzs/validador-registros-tabulares (5 de 10 recuperados, menos de 1 s, 13 verificações);
// - documentos do Morada, da Vell e do Studoo, já levantados em Shared/portfolio (conteúdo aprovado como fonte);
// - respostas do Miguel em 12/11/2026: decisão do Quebra-Gelo, "12 prévias" da Vell, cargos na indústria, Radar,
//   e a volta de Cortex, Modus, ELOS, IFSP, SAGA e OBA (sem datas, que só voltam com fonte);
// - SPEC-RODADA.md (27/11/2026): Morada e Studoo em beta, Media Ops Hub e etiquetas de status fora,
//   tela do site público da Vell (velldigital.vercel.app, capturada em 27/11/2026).
import type { AiProjectCopy, ArcKey, CaseCopy, ExperienceCopy, NoteCopy, ProductCopy, SkillId } from "@/lib/copy-types"
import type { ReasonCode } from "@/lib/validator"

export const pt = {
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
    subtitle:
      "Cada caso conta o problema, a restrição, a decisão e onde ele está hoje. Nenhum dado de cliente.",
    arcLabels: {
      problema: "O problema",
      restricao: "A restrição",
      decisao: "A decisão",
      erro: "O que deu errado",
      fora: "O que ficou de fora",
      resultado: "Onde está",
    } as Record<ArcKey, string>,
    stepOf: "etapa {n} de {total}",
    flowHint: "Escolha uma etapa para ver o que acontece nela.",
    items: [
      {
        slug: "vell",
        title: "Vell, minha agência de sites",
        intro:
          "Cada prévia de site passa pelo mesmo fluxo, com um time de agentes de IA e quatro pontos em que eu decido. Nada sai 100% automático.",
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
          { label: "Publicação", note: "A prévia vai ao ar com noindex: fica fora da busca e abre para quem tem o link." },
          { label: "Envio", mine: true, note: "É o único passo que chega a alguém de fora, e nenhuma prévia sai sem a minha aprovação." },
        ],
        arc: [
          ["problema", "Fazer uma prévia de site sob medida para cada negócio, rápido o bastante para ir no primeiro contato e sem cara de template."],
          ["restricao", "Nada sai sem mim: nenhuma prévia vai ao ar nem chega a alguém sem a minha aprovação. E nada é inventado: preço, nota, depoimento, telefone e horário só com fonte."],
          ["decisao", "Agentes com papéis separados, porque quem constrói não revisa. O revisor dá nota por critério e só aprova com todos em 8,5 ou mais; o QA reprova sozinho o que não passa em texto de 16 px, alvos de 44 px, contraste AA e LCP abaixo de 2,5 s."],
          ["resultado", "12 prévias até agora (12/11/2026). As regras ficam num arquivo único que todos os agentes leem antes de começar, e cada reprovação minha vira uma linha nova. As prévias vão ao ar com noindex, só para quem tem o link."],
        ],
        image: {
          alt: "Primeira dobra do site público da Vell: o título \"sua presença, no ar, para pousadas.\", o botão \"ver as três versões\" e o preço a partir de R$ 1.497, uma vez.",
          caption: "A primeira dobra do site público da Vell, capturada em 27/11/2026.",
        },
        link: { href: "https://velldigital.vercel.app", label: "site da Vell" },
      },
      {
        slug: "morada",
        title: "Morada, app para imigrantes",
        intro:
          "Em beta público. Dinheiro, documentos e prazos para quem mora num país novo. Produto meu: app, API, banco e deploy, em português, espanhol e inglês.",
        flowLabel: "as camadas do app",
        flow: [
          { label: "App · Expo", note: "App nativo. Na v1, optei por ele para os lembretes de prazo e o uso com o app fechado, e a versão web ficou de fora." },
          { label: "Cache · TanStack Query", note: "Guarda a última leitura: com rede ruim, o app mostra o que já tinha recebido." },
          { label: "Contrato · Zod", note: "O mesmo schema valida o formulário no app e de novo na API." },
          { label: "API · Next.js", note: "Saldo, totais e status são calculados só aqui, para a tela inicial, as finanças, o relatório e o PDF sempre baterem." },
          { label: "Banco · PostgreSQL", note: "O app nunca fala com o banco nem com um provedor externo, e não carrega segredo: tudo passa pela API." },
        ],
        arc: [
          ["problema", "Quem chega a um país novo usa o celular na rua, muitas vezes com uma mão e com dados móveis limitados. Precisa saber quanto ganhou e gastou, quem ainda deve e qual prazo de documento vence."],
          ["restricao", "Privacidade e rede ruim. O app nunca fala com o banco nem com um provedor externo e não carrega segredo; com rede ruim, mostra a última leitura. E três idiomas desde o primeiro dia."],
          ["decisao", "Saldo, totais e status são calculados só no servidor, para a tela inicial, as finanças, o relatório e o PDF sempre baterem. O saldo mostra só o que é real: o que está a receber ou a pagar nunca entra nele. O mesmo schema Zod valida o formulário no app e de novo na API."],
          ["fora", "Uma versão web na v1: para os lembretes de prazo e o uso com o app fechado, optei pelo app nativo. O login só por código no e-mail virou senha, para entrar todo dia sem abrir o e-mail. E no dia da contratação o servidor da UE estava esgotado: escolhi o Canadá e aceitei cerca de 100 ms a mais por chamada."],
          ["resultado", "Beta público aberto em getmorada.app/beta, com build no TestFlight desde 26/10/2026 e os primeiros testadores de fora já cadastrados. A API passa de 1.100 testes."],
        ],
        image: { alt: "Tela inicial do Morada: saudação para Ana em Valência, saldo de € 682,60 com o equivalente em reais e os botões Recebi e Gastei.", caption: "A tela inicial do app, com os dados fictícios usados nos prints da loja. O app está em português." },
        link: { href: "https://getmorada.app/beta", label: "getmorada.app/beta" },
      },
      {
        slug: "studoo",
        title: "Studoo, app de estudos com IA",
        intro:
          "Em beta. Feito com o time Ponto e Vírgula, do qual faço parte.",
        arc: [
          ["problema", "Quem trabalha e estuda ao mesmo tempo tem janelas curtas, como 15 minutos no ônibus ou no almoço, e uma prova chegando. Precisa ir ao essencial e saber que entendeu, não de mais um lugar para guardar PDF."],
          ["restricao", "A IA sugere, mas não decide: nada do que ela gera entra no plano sem o aceite explícito da pessoa."],
          ["decisao", "A pessoa diz o que quer aprender, e a IA propõe um plano sobre o próprio material: lições curtas, exercício logo depois, revisão espaçada e foco."],
          ["resultado", "Já está em beta, ainda sem link público."],
        ],
      },
      {
        slug: "quebra-gelo",
        title: "Quebra-Gelo, 1º lugar num hackathon da OpenAI",
        intro:
          "Hackathon OpenAI DevDay Exchange Community, em São Paulo, organizado pelos OpenAI Codex Ambassadors. Feito em dupla com Julio Akamine.",
        body:
          "Um pet virtual multiplayer em tempo real, feito em um dia e em dupla. Meu papel: desenvolvimento, do produto ao deploy.",
        arc: [
          ["decisao", "O momento em que decidimos que o jogo podia ser sobre o evento, e não sobre uma situação qualquer. A regra ficou assim: o pet só evolui quando você conversa com alguém de verdade ali."],
          ["restricao", "Um dia, em dupla. Coube o essencial: multiplayer em tempo real por WebSocket, o pet criado por IA multimodal com saída estruturada e um telão ao vivo para a organização acompanhar."],
          ["resultado", "1º lugar entre 25 equipes. Prêmio da OpenAI: US$ 1.000 em créditos Codex para a equipe e 12 meses de ChatGPT Pro para cada integrante."],
        ],
        link: { href: "https://quebra-gelo.julioakamine.com", label: "abrir o Quebra-Gelo" },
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
    noLink: "sem link público",
    products: {
      morada: {
        description:
          "Em beta público, com build no TestFlight desde 26/10/2026. Dinheiro, documentos e prazos para quem mora num país novo, em português, espanhol e inglês.",
        role: "Produto meu: app, API, banco e deploy.",
      },
      studoo: {
        description:
          "Em beta. App de estudos com IA para quem tem pouco tempo: plano sobre o próprio material, lições curtas, exercícios, revisão espaçada e foco. Nada do que a IA gera entra no plano sem o aceite da pessoa.",
        role: "Feito com o time Ponto e Vírgula, do qual faço parte.",
      },
      vellfinancing: {
        description:
          "Controle financeiro pessoal: lançamentos, orçamento, metas, investimentos e importação de extrato bancário OFX/CSV.",
        role: "Desenvolvimento completo, do zero.",
      },
    } as Record<"morada" | "studoo" | "vellfinancing", ProductCopy>,
    olderHeading: "Projetos anteriores (web)",
    showOlder: "ver projetos anteriores",
    older: {
      cortex: {
        description:
          "Painel administrativo para um buffet tocar o dia a dia: pedidos, eventos e controle da operação em um só lugar.",
        role: "Desenvolvimento front-end e integração dos fluxos operacionais.",
      },
      modus: {
        description:
          "Sistema de gestão de manutenção: ordens de serviço, ativos e equipes operacionais reunidos num lugar só.",
        role: "Desenvolvimento front-end e modelagem dos fluxos de manutenção.",
      },
      elos: {
        description:
          "Sistema de gestão com cadastro de usuários, endereços e estabelecimentos, mapa interativo via Leaflet e busca de CEP pela API ViaCEP. Dados em LocalStorage.",
        role: "Desenvolvimento front-end completo, do zero.",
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
      },
      "pipeline-tendencia-conteudo": {
        description:
          "Pipeline que ingere dados de APIs externas, filtra, classifica com um agente de LLM e executa o fluxo completo sem intervenção humana.",
        role: "Pipeline, integração com o agente e deploy.",
        highlights: ["publicado em contêiner na Fly.io"],
        diagramSteps: ["Sinal externo (API)", "Ingestão", "Agente classifica", "Fluxo executado", "Publicação"],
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
