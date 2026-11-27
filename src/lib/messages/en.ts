import type { Messages } from "@/lib/i18n-types"

export const en: Messages = {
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
  about: {
    eyebrow: "About",
    title: "What I do now and where I come from",
    paragraphs: [
      "I'm a full stack developer at Enviagora. There, I run every project on Google Cloud with Terraform, and I'm part of the team building EnviaMind, the single platform that brings together HR, operations, the gatehouse, finance and leadership.",
      "On AI, I build flows meant for production. What the model extracts goes through validation, a confidence threshold or a person's approval before it turns into an action. I don't lock into one provider (Claude, Gemini and GPT via Vertex AI and OpenRouter), I track the cost of every call and I pick the model by evaluation.",
      "Before software, I came through industry: a technical degree in Systems Development from SENAI, mechanical drafting, electromechanical maintenance, and roles at Panasonic, Hutchinson and in R&D at Soft Film. I'm now studying Systems Analysis and Development at IFSP.",
      "Outside work, I have two products in beta: Morada, an app for immigrants that I built from the app to the deploy, and Studoo, a study app with AI built with the Ponto e Vírgula team, which I'm part of.",
    ],
    stackLabel: "Stack",
    stack:
      "TypeScript, Node.js, React, Next.js, Fastify, PostgreSQL, Prisma, Zod, Python, Google Cloud, Terraform, Docker, GitHub Actions, Vertex AI and AI SDK.",
  },
  experience: {
    moreLabel: "more details",
    eyebrow: "Experience",
    title: "Where I've put my hands",
    items: [
      {
        period: "current",
        role: "Full Stack Developer",
        org: "Enviagora",
        desc: "I build the company's internal systems and take them to production, from infrastructure to AI flows.",
        highlights: [
          "I led the migration of the HR Hub to Google Cloud: a full rehearsal in QA, row count and checksum validation and a cutover of about 45 minutes, with rollback ready.",
          "In the meeting recorder, an agent reads the transcript every 45 s and proposes commitments, each anchored to the excerpt it came from. They only become ClickUp tasks after a person approves them. Switching models by benchmark took the word error rate from 13.4% to 7.6%.",
          "In digital onboarding, document reading uses the PDF text and falls back to vision models only when needed; the models were compared blind before the choice.",
        ],
        more: [
          "Platform on Google Cloud in Terraform: Cloud Run, private-IP Cloud SQL, Secret Manager, Load Balancer and Cloud DNS. CI/CD on GitHub Actions with Workload Identity Federation, secret scanning and approval-gated production deploys. A monorepo with about 20 systems imported with full history.",
          "Data in PostgreSQL in layers (raw, trusted and refined) per department, a universal person key, RLS, server-side RBAC and an outbox for the ClickUp and ZapSign integrations.",
          "Meeting recorder: a local-first PWA that uploads audio in chunks, with receipt acknowledgements and no audio loss; streaming transcription (Gemini Live) and a final pass with diarization; a second model reviews it against a knowledge base.",
          "Digital onboarding: extraction per document type, deterministic normalization and identity cross-checks, with fallback via OpenRouter.",
          "Gatehouse: license plate reading with vision (Claude on Vertex AI), with minimum confidence and human confirmation.",
          "5S audits: a mobile app with camera and QR codes, server-side scoring and anti-fraud.",
        ],
      },
      {
        role: "R&D Assistant",
        org: "Soft Film",
        desc: "Research and development in an industrial setting.",
      },
      {
        role: "Apprentice",
        org: "Hutchinson and Panasonic",
        desc: "My first steps in industry, in administrative routines.",
      },
    ],
  },
  cases: {
    eyebrow: "Cases",
    title: "Systems I designed and built",
    subtitle: "Each case tells the problem, the constraint, the decision and where it stands today. No client data.",
    arcLabels: {
      problema: "The problem",
      restricao: "The constraint",
      decisao: "The decision",
      erro: "What went wrong",
      fora: "What was left out",
      resultado: "Where it stands",
    },
    stepOf: "step {n} of {total}",
    flowHint: "Pick a step to see what happens in it.",
    items: [
      {
        slug: "vell",
        title: "Vell, my website studio",
        intro:
          "Every website preview goes through the same flow, with a team of AI agents and four points where I decide. Nothing ships 100% automatically.",
        flowLabel: "the flow of a preview",
        flowStart: 1,
        flow: [
          { label: "Research and dossier", note: "Research builds the business dossier. Prices, ratings, testimonials, phone numbers and hours only go in with a source." },
          { label: "Target and direction", mine: true, note: "I approve the target and the direction before anything is built. A wrong course here repeats in every step after it." },
          { label: "Build", note: "An agent builds the preview following the single rules file every agent reads before starting." },
          { label: "Draft", mine: true, note: "I look at the draft before QA and review. Changing course here costs less than later." },
          { label: "Automated QA", note: "It rejects on its own anything that fails 16 px text, 44 px targets, AA contrast and LCP under 2.5 s." },
          { label: "Independent review", note: "Another agent reviews, because whoever builds doesn't review. It scores each criterion and only approves with all of them at 8.5 or above." },
          { label: "Final version", mine: true, note: "I approve the final version. Each of my rejections becomes a new line in the rules file." },
          { label: "Publishing", note: "The preview goes live with noindex: it stays out of search and opens for anyone with the link." },
          { label: "Sending", mine: true, note: "It's the only step that reaches someone outside, and no preview goes out without my approval." },
        ],
        arc: [
          ["problema", "Make a custom website preview for each business, fast enough to go with the first contact and without looking like a template."],
          ["restricao", "Nothing goes out without me: no preview goes live or reaches anyone without my approval. And nothing is made up: prices, ratings, testimonials, phone numbers and hours only with a source."],
          ["decisao", "Agents with separate roles, because whoever builds doesn't review. The reviewer scores each criterion and only approves with all of them at 8.5 or above; QA rejects on its own anything that fails 16 px text, 44 px targets, AA contrast and LCP under 2.5 s."],
          ["resultado", "12 previews so far (11/12/2026). The rules live in a single file every agent reads before starting, and each rejection of mine becomes a new line. Previews go live with noindex, only for people who have the link."],
        ],
        image: {
          alt: "Top of the public Vell website, in Portuguese: the headline \"sua presença, no ar, para pousadas.\" (your presence, online, for guesthouses), the \"ver as três versões\" (see the three versions) button and the starting price of R$ 1,497, paid once.",
          caption: "The top of the public Vell website, captured on 11/27/2026. The site is in Portuguese.",
        },
        link: { href: "https://velldigital.vercel.app", label: "Vell website" },
      },
      {
        slug: "morada",
        title: "Morada, an app for immigrants",
        intro:
          "In public beta. Money, documents and deadlines for people living in a new country. My own product: app, API, database and deploy, in Portuguese, Spanish and English.",
        flowLabel: "the app's layers",
        flow: [
          { label: "App · Expo", note: "A native app. For v1, I chose it for deadline reminders and use with the app closed, and the web version was left out." },
          { label: "Cache · TanStack Query", note: "It keeps the last reading: on a bad network, the app shows what it already had." },
          { label: "Contract · Zod", note: "The same schema validates the form in the app and again in the API." },
          { label: "API · Next.js", note: "Balance, totals and status are computed only here, so the home screen, finances, report and PDF always match." },
          { label: "Database · PostgreSQL", note: "The app never talks to the database or an external provider and carries no secrets: everything goes through the API." },
        ],
        arc: [
          ["problema", "People who just arrived in a new country use their phone on the street, often one-handed and on limited mobile data. They need to know how much they earned and spent, who still owes them and which document deadline is coming up."],
          ["restricao", "Privacy and bad networks. The app never talks to the database or an external provider and carries no secrets; on a bad network it shows the last reading. And three languages from day one."],
          ["decisao", "Balance, totals and status are computed only on the server, so the home screen, finances, report and PDF always match. The balance shows only what is real: money to receive or to pay never goes into it. The same Zod schema validates the form in the app and again in the API."],
          ["fora", "A web version in v1: for deadline reminders and use with the app closed, I chose the native app. Email-code-only login became a password, so people can sign in every day without opening their email. And on the day I signed up, the EU server was sold out: I chose Canada and accepted about 100 ms more per call."],
          ["resultado", "Public beta open at getmorada.app/beta, with a TestFlight build since 10/26/2026 and the first outside testers already signed up. The API has more than 1,100 tests."],
        ],
        image: { alt: "Morada home screen: a greeting for Ana in Valencia, a balance of € 682.60 with the amount in reais, and the Received and Spent buttons.", caption: "The app's home screen, with the fictional data used in the store screenshots. The app is shown in Portuguese." },
        link: { href: "https://getmorada.app/beta", label: "getmorada.app/beta" },
      },
      {
        slug: "studoo",
        title: "Studoo, a study app with AI",
        intro:
          "In beta. Built with the Ponto e Vírgula team, which I'm part of.",
        arc: [
          ["problema", "People who work and study at the same time get short windows, like 15 minutes on the bus or at lunch, with an exam coming up. They need to get to the essentials and know they understood, not one more place to store PDFs."],
          ["restricao", "The AI suggests, it doesn't decide: nothing it generates goes into the plan without the person's explicit acceptance."],
          ["decisao", "The person says what they want to learn, and the AI proposes a plan built on their own material: short lessons, an exercise right after, spaced review and focus."],
          ["resultado", "Already in beta, with no public link yet."],
        ],
      },
      {
        slug: "quebra-gelo",
        title: "Quebra-Gelo, 1st place at an OpenAI hackathon",
        intro:
          "OpenAI DevDay Exchange Community Hackathon, in São Paulo, run by the OpenAI Codex Ambassadors. Built in a pair with Julio Akamine.",
        body:
          "A real-time multiplayer virtual pet, built in one day and in a pair. My role: development, from product to deploy.",
        arc: [
          ["decisao", "The moment we decided the game could be about the event itself, not about just any situation. The rule became: the pet only grows when you actually talk to someone there."],
          ["restricao", "One day, in a pair. The essentials fit: real-time multiplayer over WebSocket, the pet created by multimodal AI with structured output, and a live big screen so the organizers could follow along."],
          ["resultado", "1st place out of 25 teams. OpenAI prize: US$ 1,000 in Codex credits for the team and 12 months of ChatGPT Pro for each member."],
        ],
        link: { href: "https://quebra-gelo.julioakamine.com", label: "open Quebra-Gelo" },
      },
    ],
  },
  process: {
    eyebrow: "How I work",
    title: "From requirement to production, no shortcuts",
    items: [
      {
        title: "Spec before code",
        desc: "Every delivery starts with a spec and a first slice with acceptance criteria. Decisions are recorded in ADRs, and anything not decided yet is written down as open instead of becoming an assumption.",
      },
      {
        title: "Whoever builds doesn't review",
        desc: "I build with agents (Claude Code, Cursor), and someone else does the review. At Enviagora, every PR goes through Vitest, Playwright and review. At Vell, a reviewer agent scores each criterion and only approves with all of them at 8.5 or above.",
      },
      {
        title: "Model output becomes an action only with proof",
        desc: "A Zod schema, the source excerpt, a confidence threshold and a person's approval before any external effect. Models are picked by benchmark: in the meeting recorder, the word error rate went from 13.4% to 7.6%.",
      },
      {
        title: "Production with a way back",
        desc: "Deploys only with approval and no static key; migrations with a rehearsal in QA, row counts and checksums and rollback ready. In Morada, balance and totals are computed only on the server, and the app carries no secrets.",
      },
    ],
    explorer: {
      title: "Explore the method by type of delivery",
      intro:
        "Pick what needs to be done. The method shows the shortest sequence of skills (reusable instructions the agents and I follow), the proof needed to move on and what blocks the handoff.",
      tabsLabel: "Types of delivery",
      sequence: "Minimum sequence",
      proof: "Proof to move on",
      blocks: "What blocks the handoff",
      where: "Where it shows up",
      skills: {
        "especificar-e-planejar": "contracts and a first slice with acceptance",
        "refatorar-frontend": "comparable baseline and invariants",
        "desenhar-jornadas": "preserved actions and a testable flow",
        "validar-e-versionar": "two passes and a verdict with evidence",
        "seguranca-e-integracoes": "access boundaries and refusal cases",
        "implantar-e-pilotar": "environment, authorization and a way back",
        "coordenar-agentes": "roles, limits and a handoff note",
      },
      scenarios: [
        {
          id: "frontend",
          tab: "Change an existing frontend",
          skills: ["refatorar-frontend", "validar-e-versionar"],
          proof:
            "A comparable baseline and the invariants defined before touching anything. Then a responsive audit comparing before and after, with reproduced findings and a verdict.",
          blocks:
            "A broken route or contracted action, inaccessible content, contrast below the agreed level or a required check that failed.",
          where: [
            { text: "This portfolio: every change is compared to the October version, at the same widths.", label: "read it in the method article", href: "/artigos/metodo-miguel/en/" },
            { text: "Vell: QA rejects on its own anything that fails 16 px, 44 px, AA contrast and LCP.", label: "see the Vell case", href: "#vell" },
          ],
        },
        {
          id: "feature",
          tab: "New feature or risky integration",
          skills: ["especificar-e-planejar", "seguranca-e-integracoes", "desenhar-jornadas"],
          proof:
            "The first slice's contract with clear acceptance, mapped access boundaries and tested refusal cases, without losing any action from the journey.",
          blocks:
            "Work that depends on an open decision, a field exposed to the wrong role, an external effect without authorization or an unconfirmed suggestion saved as fact.",
          where: [
            { text: "EnviaMind: server-side RBAC, RLS and an outbox for ClickUp and ZapSign; in the recorder, a task only after approval.", label: "read about AI with proof", href: "/artigos/ia-em-producao-com-prova/en/" },
            { text: "Morada: balance computed only on the server, the same Zod schema in the app and the API, and no secrets in the app.", label: "see the Morada case", href: "#morada" },
          ],
        },
        {
          id: "agents",
          tab: "Several agents in parallel",
          skills: ["coordenar-agentes", "validar-e-versionar"],
          proof:
            "Separate roles and authority, an independent review by another model and a handoff note with the version, checks, blockers and next step.",
          blocks:
            "Two workstreams writing to the same file with no owner, an external action assigned without authority or a review with no defined version.",
          where: [
            { text: "Vell: agents with separate roles, whoever builds doesn't review, and four points where I decide.", label: "see the Vell case", href: "#vell" },
            { text: "This portfolio: one agent builds, another from a different model family reviews, and each slice closes with a handoff note.", label: "read it in the method article", href: "/artigos/metodo-miguel/en/" },
          ],
        },
        {
          id: "release",
          tab: "Ship to production or open a pilot",
          skills: ["implantar-e-pilotar", "validar-e-versionar"],
          proof:
            "A rehearsal in staging or QA, authorization to promote, a check of the version actually being served and rollback ready.",
          blocks:
            "Promotion without authorization, a served version that differs from the checked one, a broken essential route or a change that can lose data with no recovery path.",
          where: [
            { text: "HR Hub: a full rehearsal in QA, row counts and checksums, and a cutover of about 45 minutes with rollback ready.", label: "read the migration article", href: "/artigos/migracao-cloud-run/en/" },
            { text: "Morada: public beta with a TestFlight build since 10/26/2026 and the first outside testers.", label: "see the Morada case", href: "#morada" },
          ],
        },
      ],
    },
    methodLink: { label: "read the full article on the 9 skills", href: "/artigos/metodo-miguel/en/" },
  },
  projects: {
    eyebrow: "Projects",
    title: "What I've been building",
    productsHeading: "Products",
    productsLead: "Morada and Studoo are already in beta.",
    aiHeading: "AI & automation",
    openSite: "open site",
    viewRepo: "view repository",
    tryDemo: "try it below",
    noLink: "no public link",
    products: {
      morada: {
        description:
          "In public beta, with a TestFlight build since 10/26/2026. Money, documents and deadlines for people living in a new country, in Portuguese, Spanish and English.",
        role: "My own product: app, API, database and deploy.",
      },
      studoo: {
        description:
          "In beta. A study app with AI for people short on time: a plan built on your own material, short lessons, exercises, spaced review and focus. Nothing the AI generates goes into the plan without the person's acceptance.",
        role: "Built with the Ponto e Vírgula team, which I'm part of.",
      },
      vellfinancing: {
        description:
          "Personal finance tracker: transactions, budget, goals, investments and OFX/CSV bank statement import.",
        role: "Built end to end, from scratch.",
      },
    },
    olderHeading: "Earlier projects (web)",
    showOlder: "see earlier projects",
    older: {
      cortex: {
        description:
          "Admin dashboard for a catering business to run day-to-day operations: orders, events and operational control in one place.",
        role: "Front-end development and operational flow integration.",
      },
      modus: {
        description: "Maintenance management system: work orders, assets and operations teams brought together in one place.",
        role: "Front-end development and maintenance workflow modeling.",
      },
      elos: {
        description:
          "Management system with user, address and establishment records, an interactive Leaflet map and postal-code lookup via the ViaCEP API. Data stored in LocalStorage.",
        role: "Complete front-end development, from scratch.",
      },
    },
    ai: {
      "validador-registros-tabulares": {
        description:
          "An API that ingests order spreadsheets and validates each record against business rules, pointing to the inconsistent field. An agent rereads only the rejected orders and returns structured JSON fields to recover what can be deduced.",
        role: "Back end, AI agent and MCP server.",
        highlights: [
          "5 of 10 rejected orders recovered by the agent, in the sample batch",
          "processing in under 1 s",
          "13 end-to-end checks, including MCP over JSON-RPC",
        ],
        diagramSteps: [
          "Order spreadsheet",
          "API (FastAPI)",
          "Business rules",
          "Agent rereads rejected",
          "Recovered records",
        ],
      },
      "pipeline-tendencia-conteudo": {
        description:
          "A pipeline that ingests data from external APIs, filters it, classifies it with an LLM agent and runs the full flow with no human intervention.",
        role: "Pipeline, agent integration and deploy.",
        highlights: ["deployed in a container on Fly.io"],
        diagramSteps: ["External signal (API)", "Ingestion", "Agent classifies", "Flow runs", "Publishing"],
      },
    },
  },
  demo: {
    eyebrow: "Runs on this page",
    title: "Order validator with an AI agent",
    intro:
      "Edit the sample spreadsheet (fictional data), validate it against business rules and ask the AI to recover what it can. The rules run in your browser; only rejected orders go to the model.",
    editLabel: "Spreadsheet (CSV)",
    validate: "Validate",
    recover: "Recover with AI",
    recovering: "Recovering…",
    reset: "Reset sample",
    valid: "valid",
    rejected: "rejected",
    recovered: "recovered by AI",
    order: "Order",
    reasonsCol: "Reasons",
    corrections: "Corrections applied",
    noCorrections: "The AI found no safe correction for the remaining orders.",
    aiNote:
      "The AI only fixes what can be deduced from the order's other fields. Client, SKU, ID and deadline are never made up.",
    unavailable: "AI recovery is switched off on this site for now. Rule-based validation still works.",
    rateLimited: "Usage limit reached. Try again in a few minutes.",
    error: "Couldn't reach the AI right now.",
    reasons: {
      id_empty: "empty ID",
      id_dup: "duplicate ID: {value}",
      client_empty: "empty client",
      email: "invalid email",
      qty: "invalid quantity",
      unit: "invalid unit price",
      total: "total doesn't match",
      deadline: "deadline past or invalid",
      product_empty: "empty product",
      sku_empty: "empty SKU",
    },
  },
  notes: {
    eyebrow: "Notes",
    title: "What I write about the work",
    read: "read the article",
    items: [
      {
        title: "How I migrated the HR Hub to Google Cloud",
        summary:
          "Terraform, private-IP Cloud SQL and deploys with no static key. For the cutover, a full rehearsal in QA, row counts and checksums and about 45 minutes with rollback ready. And what that protocol doesn't prove.",
        href: "/artigos/migracao-cloud-run/en/",
      },
      {
        title: "AI in production with proof: anchors, benchmarks and human gates",
        summary:
          "How a model's output only becomes an action with proof: a Zod contract, the source excerpt and human approval in the meeting recorder, the benchmark that took the word error rate from 13.4% to 7.6%, and Vell's rule that whoever builds doesn't review.",
        href: "/artigos/ia-em-producao-com-prova/en/",
      },
      {
        title: "The Miguel Method: 9 reusable skills across EnviaMind, Vell and Morada",
        summary:
          "How I pick the smallest useful combination of methods for each delivery, require proof before moving on and keep what was observed apart from what was inferred or decided, with public examples from all three projects.",
        href: "/artigos/metodo-miguel/en/",
      },
    ],
  },
  credentials: {
    eyebrow: "Education",
    title: "Education & awards",
    educationHeading: "Education",
    awardsHeading: "Awards",
    education: [
      { title: "Systems Analysis and Development", org: "IFSP · in progress" },
      { title: "Technical degree in Systems Development", org: "SENAI" },
      { title: "Mechanical drafting and electromechanical maintenance", org: "industrial background" },
    ],
    awards: [
      {
        year: "2026",
        title: "1st place at the OpenAI DevDay Exchange Community Hackathon (São Paulo)",
        desc: "Out of 25 teams, with Quebra-Gelo, built in a pair in one day.",
      },
      {
        year: "2026",
        title: "SAGA SENAI Ambassador, Innovation Projects",
        desc: "The only student selected on performance to represent the institution, present projects and mentor other students.",
      },
      {
        title: "Brazilian Astronomy and Astronautics Olympiad",
        desc: "A gold medal and a silver medal.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Got a system that needs to reach production?",
    body: "Or an AI flow that needs control before it turns into an action? Write to me by email or on LinkedIn.",
  },
  footer: {
    source: "source code",
  },
}
