import type { Messages } from "@/lib/i18n-types"
import { firstFoldEn } from "@/lib/messages/first-fold"

export const en: Messages = {
  ...firstFoldEn,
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
    subtitle: "Each case tells the problem, what I did, the technical decisions and where it stands today. No client data.",
    arcLabels: {
      problema: "The problem",
      fiz: "What I did",
      fizemos: "What we did",
      decisoes: "The technical decisions",
      restricao: "The constraint",
      decisao: "The decision",
      erro: "What went wrong",
      fora: "What was left out",
      resultado: "Result and where it stands",
    },
    stepOf: "step {n} of {total}",
    flowHint: "Pick a step to see what happens in it.",
    items: [
      {
        slug: "vell",
        title: "Vell, my website studio",
        intro: "Every website preview goes through the same flow, with a team of AI agents and four points where I decide. Nothing ships 100% automatically.",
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
          ["problema", "Make a custom website preview for each business, fast enough to go out with the first contact and without looking like a template. On the Vell site, the client sees all three versions before paying."],
          ["fiz", "I built the flow end to end: business research, preview build, QA, review, publishing and sending, each step with an agent in its own role. I write the rules every agent reads and I decide at four points: target and direction, draft, final version and sending."],
          ["decisoes", "Agents with separate roles, because whoever builds doesn't review. The reviewer scores each criterion and only approves with all of them at 8.5 or above. QA rejects on its own anything that fails 16 px text, 44 px targets, AA contrast and LCP under 2.5 s. Nothing goes out without me: no preview goes live or reaches anyone without my approval. And nothing is made up: prices, ratings, testimonials, phone numbers and hours only go in with a source."],
          ["resultado", "12 previews so far (Nov 12, 2026). The rules live in a single file every agent reads before starting, and each rejection of mine becomes a new line. Previews go live with noindex, only for people who have the link. The public site is at velldigital.com.br."],
        ],
        gallery: {
          label: "Screens from the Vell website",
          shots: [
            {
              tab: "Top of the page",
              alt: "Top of the public Vell website, in Portuguese: the headline \"sua presença, no ar, para pousadas.\" (your presence, online, for guesthouses), the \"ver as três versões\" (see the three versions) button and the starting price of R$ 1,497, paid once.",
              caption: "The top of the public Vell site, with the promise and the starting price. The site is in Portuguese.",
            },
            {
              tab: "The three versions",
              alt: "The three-versions section of the Vell website, in Portuguese: niche for R$ 1,497, intermediate for R$ 2,697 and maximum for R$ 3,997, each paid once and with a delivery time, next to the preview of the niche version on a fictional property development, Ourela, created by Vell itself.",
              caption: "The three versions with price and delivery time, next to the preview of a fictional property development created by Vell.",
            },
            {
              tab: "How it works",
              alt: "The How it works section of the Vell website, in Portuguese: the headline \"você vê o seu site pronto antes de pagar.\" (you see your finished site before paying) and five steps, conversation, research, three versions, review and live, with a note that Miguel Vaz is the one who builds the site and nothing goes live without the client's approval.",
              caption: "The process in five steps, from the first conversation to the site going live: the client sees the finished site before paying.",
            },
          ],
        },
        link: {
          href: "https://velldigital.com.br",
          label: "Vell website",
        },
      },
      {
        slug: "morada",
        title: "Morada, an app for immigrants",
        intro: "In public beta. Money, documents and deadlines for people living in a new country. My own product: app, API, database and deploy, in Portuguese, Spanish and English.",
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
          ["fiz", "I built Morada from app to deploy: the native app in Expo, the API in Next.js, the database in PostgreSQL and the three languages. The app records what comes in and goes out, keeps what is real apart from what is still to receive or to pay, and holds a Journey of documents with the next step, the deadline and what is usually asked for in each procedure."],
          ["decisoes", "Balance, totals and status are computed only on the server, so the home screen, finances, report and PDF always match. The balance shows only what is real: money to receive or to pay never goes into it. The same Zod schema validates the form in the app and again in the API. The app never talks to the database or an external provider and carries no secrets; on a bad network it shows the last reading."],
          ["fora", "A web version in v1: for deadline reminders and use with the app closed, I chose the native app. Email-code-only login became a password, so people can sign in every day without opening their email. And on the day I signed up, the EU server was sold out: I chose Canada and accepted about 100 ms more per call."],
          ["resultado", "Public beta open at getmorada.app/beta, with a TestFlight build since Oct 26, 2026 and the first outside testers already signed up. The API has more than 1,100 tests."],
        ],
        gallery: {
          label: "Morada app screens, with fictional data",
          shots: [
            {
              tab: "Real balance",
              alt: "Morada home screen: a greeting for Ana in Valencia, a balance of € 682.60 with the equivalent of R$ 4,330.07 and the rate used, the Received and Spent buttons, and a field to type an entry, such as \"recebi 80 da Maria\" (received 80 from Maria).",
              caption: "The balance in euros with the amount in reais and the exchange rate used. Money to receive or to pay is not part of it.",
            },
            {
              tab: "Journey",
              alt: "Morada's My Journey screen for Spain: progress of 3 of 22 steps (13%), in three phases, Arrive, Settle in and Stay, and the next-step card, the NIE, in 6 days, with the list of what is usually asked for: valid passport and copy, form EX-15 and payment of the fee.",
              caption: "The NIE Journey in Spain: 3 of 22 steps, the next step with its deadline and what is usually asked for.",
            },
            {
              tab: "Finances",
              alt: "Morada's Finances screen for October 2026: € 107.60 left over, € 625.00 in and € 517.40 out, with the change from September and a bar chart of the result from May to October.",
              caption: "The October summary: how much was left over, what came in, what went out, and the month-by-month result. Fictional data; the app is shown in Portuguese.",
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
        title: "Studoo, a study app with AI",
        intro: "In beta on the web, Android and iPhone. Built with the Ponto e Vírgula team, with Julio Akamine.",
        flowLabel: "the path of a lesson",
        flow: [
          {
            label: "Material or topic",
            note: "A notebook photo, PDF, DOCX, CSV or just a topic. The path builds on screen, lesson by lesson, and can be cancelled without saving anything.",
          },
          {
            label: "Path with page citation",
            note: "Each lesson made from the material shows the literal excerpt and the source page. The server looks for the excerpt on the page and warns when it can't find it.",
          },
          {
            label: "3-step Bridge on a mistake",
            note: "The AI finds where the reasoning went off and builds three steps: another way in, a new example and a challenge. Then the student goes back to the exercise.",
          },
          {
            label: "Teach Stu",
            note: "By text, by a recording of up to 60 seconds or in a voice conversation. Feedback comes in four parts: what made sense, what to review, a question to take the idea further and the next step.",
          },
        ],
        arc: [
          ["problema", "People who study on their own, mostly on a phone, find videos and PDFs in abundance but get stuck when it's time to practice. The answer key says they got it wrong without saying where the reasoning went off. What they have at hand is a notebook, a textbook and a phone: in Brazil, 87% of internet users in classes D and E go online only through a phone (TIC Domicílios 2025)."],
          ["fizemos", "The student types a topic or sends a photo of the notebook, a PDF, a DOCX or a CSV, and gets a path of short lessons with exercises. Each lesson made from the material shows the literal excerpt and the page it came from. When the student gets it wrong, the AI finds where the reasoning went off and builds a 3-step Bridge: another way into the idea, a new example and a challenge. Then they go back to the exercise. At the end of the lesson, they explain what they understood to Stu, by text or voice, and get feedback in four parts: what made sense, what to review, a question to take the idea further and the next step."],
          ["decisoes", "The AI suggests, it doesn't decide: nothing it generates goes in without the person's explicit control. The server looks for the quote on the cited page; if it can't find it, it shows the page and warns that the excerpt was not located. The AI sits behind a single server-side boundary, with structured output and safety screening, and the student's text is treated as data, never as instructions. Web and app share one contract, and progress is kept on the server so the same account continues on all three platforms. The uploaded file is not stored, and the extracted text expires after 24 hours."],
          ["fora", "The app is still outside the stores: on Android it installs as an APK, and on iPhone through TestFlight. The citation proves the excerpt exists in the material, not that the AI's explanation is right."],
          ["resultado", "In beta on the web, Android (7 or newer) and iPhone. It's free, in Portuguese and opens without signing up. CI runs 1,587 automated tests, none failing (run of Nov 29, 2026, commit cfe19cf). In a measurement on production on Nov 30, 2026, 21 of 22 lessons generated from uploaded materials cited an excerpt the server located on the stated page. The sample is small: 6 DOCX materials, written by us, in a single run."],
        ],
        gallery: {
          label: "Studoo screens on the web",
          shots: [
            {
              tab: "Path map",
              alt: "Studoo's path map on the web, in Portuguese: a winding road of numbered lessons, with lesson 1 completed, a counter showing 1 of 6 lessons and the lesson 2 card with a Começar (Start) button.",
              caption: "The path map: lessons in sequence, saved progress and the next lesson ready to start.",
            },
            {
              tab: "3-step Bridge",
              alt: "Studoo's review screen, in Portuguese, \"Outro jeito de entender\" (Another way to understand): after a wrong answer in a perspective-drawing exercise, the three-step bridge between \"Onde travou\" (Where you got stuck) and \"Exercício\" (Exercise), with step 1, \"Outro caminho\" (Another route), and a \"Ver exemplo\" (See example) button.",
              caption: "The Bridge after a mistake: three steps by another route, then back to the exercise.",
            },
            {
              tab: "Teach Stu",
              alt: "Studoo's Teach Stu screen, in Portuguese: feedback in four cards, \"O que fez sentido\" (What made sense) with three points checked, \"O que revisar\" (What to review), \"Leve a ideia adiante\" (Take the idea further) and \"Próximo passo\" (Next step), and an \"Ir para a prática\" (Go to practice) button.",
              caption: "Teach Stu feedback in four parts: what made sense, what to review, an idea to take further and the next step.",
            },
          ],
        },
      },
      {
        slug: "quebra-gelo",
        title: "Quebra-Gelo, 1st place at an OpenAI hackathon",
        intro: "OpenAI DevDay Exchange Community Hackathon, in São Paulo, run by the OpenAI Codex Ambassadors. Built in a pair with Julio Akamine.",
        flowLabel: "the game loop",
        flow: [
          {
            label: "Pet in 5 screens",
            note: "The pet is built in five short screens: species, accessory, field, what the person is looking for and what they can help with. No photo and no long sign-up.",
          },
          {
            label: "Real meeting (QR / code)",
            note: "The mission asks for a real person. The other person scans the QR or types your pet's 4-letter code, and the meeting counts for both.",
          },
          {
            label: "Progress on the server",
            note: "The server records the meeting for both players and saves progress chapter by chapter.",
          },
          {
            label: "Live event big screen",
            note: "The organizers follow, on a big screen, how many people have a pet, how many meetings happened and how many reached an ending.",
          },
        ],
        arc: [
          ["problema", "At an event full of people, most talk only to those they already know. Anyone who arrives alone doesn't know how to start a conversation, and the networking the event promises happens by chance and leaves no trace."],
          ["decisao", "The game would be about the event itself, not about just any situation. The rule: the pet only moves forward when you actually talk to someone there. The player shows the QR code or the 4-letter code of their pet, the other person scans or types it, and the meeting counts for both."],
          ["fiz", "Development, from product to deploy, in a pair with Julio Akamine and in one day."],
          ["decisoes", "The pet is built in five short screens, with no photo and no long sign-up. The game engine is a pure function, (state, action) → state, so the rules can be tested without a browser. The core runs without AI, on purpose: the story is hand-written, and the game works even on the event's bad network. The server stores progress chapter by chapter and feeds the live big screen. So the game can't be shortcut, a meeting is mutual, there is a pause between meetings and a lockout after too many wrong codes."],
          ["resultado", "1st place out of 25 teams. OpenAI prize: US$ 1,000 in Codex credits for the team and 12 months of ChatGPT Pro for each member."],
        ],
        gallery: {
          label: "Quebra-Gelo screens and game loop",
          shots: [
            {
              tab: "Map and mission",
              alt: "Quebra-Gelo screen, in Portuguese: a 3D voxel map with numbered islands joined by a path to the event stage and, beside it, the card for Mission 1 of 4, \"Conheça alguém de outra área\" (Meet someone from another field), with the player's QR and 4-letter code and a field to type the other person's code.",
              caption: "The 3D map with the mission islands and the Mission 1 card: show your own code or type the other person's.",
            },
            {
              tab: "DevDay stage",
              alt: "Quebra-Gelo screen: the OpenAI DevDay Community Hackathon São Paulo stage in 3D, with voxel pets gathered under confetti.",
              caption: "The DevDay stage at the end of the path, with the pets gathered.",
            },
            {
              tab: "The game loop",
              alt: "Four-step diagram in sequence: the pet built in five screens, the real meeting through a QR or 4-letter code, progress saved on the server and the event's live big screen.",
              caption: "A meeting counts for both players, and the big screen shows the organizers how many meetings happened.",
              legends: [
                "Pet in 5 screens",
                "Real meeting (QR / code)",
                "Progress on the server",
                "Live big screen",
              ],
            },
          ],
        },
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
    seeCase: "see the full case",
    noLink: "no public link",
    products: {
      morada: {
        description: "An app for immigrants: real balance, a Journey of documents and a monthly finance summary. Public beta, in Portuguese, Spanish and English.",
        role: "My own product: app, API, database and deploy.",
        thumbAlt: "Morada home screen with the balance in euros and the equivalent in reais.",
      },
      studoo: {
        description: "A study app with AI: a photo of the notebook becomes a path of lessons with page citations, a mistake becomes a 3-step bridge and the student teaches Stu. In beta on the web, Android and iPhone.",
        role: "Built with the Ponto e Vírgula team, with Julio Akamine.",
        thumbAlt: "Studoo path map, with lessons in sequence.",
      },
      vellfinancing: {
        problem: "A finance spreadsheet breaks at three points: it doesn't sync across devices, it can't import the bank statement and it doesn't survive a corrupted file.",
        did: "Personal finance control in pt-BR: entries, budget by category, goals and investments, with OFX or CSV statement import, categorization by description and hash-based deduplication. It exports to Excel, PDF and a JSON backup.",
        decision: "The data moved from a JSON blob in a KV store to relational tables in PostgreSQL, and every query is scoped to the token's user. The frontend uses classic scripts, with no build step, and a test fails if any referenced handler doesn't exist. Accepted cost: no tree-shaking.",
        result: "30 automated tests and CI running lint and tests on every push. Known limits: a comma-separated CSV with decimal commas is only read with the ; delimiter, and editing the same record on two devices at once keeps the last write.",
        role: "Full development, from scratch.",
        thumbAlt: "MV Financing diagram: an imported statement becomes entries, a budget by category, a goal and investments.",
      },
    },
    olderHeading: "Earlier projects (web)",
    showOlder: "see earlier projects",
    older: {
      cortex: {
        description:
          "Admin dashboard for a catering business to run day-to-day operations: orders, events and operational control in one place.",
        role: "Front-end development and operational flow integration.",
        thumbAlt: "Screenshot of the Cortex demo, an admin dashboard for a catering business.",
      },
      modus: {
        description: "Maintenance management system: work orders, assets and operations teams brought together in one place.",
        role: "Front-end development and maintenance workflow modeling.",
        thumbAlt: "Screenshot of the Modus demo, a maintenance management system.",
      },
      elos: {
        description:
          "Management system with user, address and establishment records, an interactive Leaflet map and postal-code lookup via the ViaCEP API. Data stored in LocalStorage.",
        role: "Complete front-end development, from scratch.",
        thumbAlt: "ELOS home screen, with the users, addresses, establishments and messages modules.",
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
        problem: "Order spreadsheets arrive with empty or duplicate IDs, invalid emails, totals that don't add up and expired deadlines.",
        decision: "The business rules run without AI. The agent only sees what was rejected and only fixes what can be deduced from the order's other fields: customer, SKU, ID and deadline are never invented. An MCP server exposes the tools to other agents.",
        diagramAlt: "Validator flow: order spreadsheet, FastAPI API, business rules, an agent that rereads the rejected orders and recovered records.",
      },
      "pipeline-tendencia-conteudo": {
        description:
          "A pipeline that ingests data from external APIs, filters it, classifies it with an LLM agent and runs the full flow with no human intervention.",
        role: "Pipeline, agent integration and deploy.",
        highlights: ["deployed in a container on Fly.io"],
        diagramSteps: ["External signal (API)", "Ingestion", "Agent classifies", "Flow runs", "Publishing"],
        diagram: {
          alt: "Five-step diagram in sequence: external APIs, ingestion and filtering, classification by an LLM agent, a run with no human intervention and publishing in a container on Fly.io.",
          legends: [
            "External APIs",
            "Ingestion and filtering",
            "Classification by an LLM agent",
            "Run with no human intervention",
            "Published in a container on Fly.io",
          ],
        },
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
