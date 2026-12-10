// Bilingual content layer (EN/FR). Every visible string lives here so the
// language toggle can swap the entire site instantly.

export type Locale = "en" | "fr";
export const LOCALES: Locale[] = ["en", "fr"];
export const DEFAULT_LOCALE: Locale = "en";

/** Reading lens — reframes the site for a business vs technical reader. */
export type Lens = "business" | "technical";
export const LENSES: Lens[] = ["business", "technical"];
export const DEFAULT_LENS: Lens = "technical";

export type ProjectId = "aura" | "nexus" | "maestro";

/** Non-localized project facts. */
export interface ProjectBase {
  id: ProjectId;
  index: string;
  tech: string[];
  liveUrl: string;
  codeUrl: string;
  poster: string;
  video: string | null;
  accent: 1 | 2 | 3;
  demo: ProjectId; // which live-demo component to render
}

export const PROJECT_BASE: ProjectBase[] = [
  {
    id: "aura",
    index: "01",
    tech: ["FastAPI", "Next.js", "Pandas", "Gemini", "Playwright", "TypeScript"],
    liveUrl: "https://aura-sooty-five-27.vercel.app",
    codeUrl: "https://github.com/skayy47/AURA",
    poster: "/cinematics/aura",
    video: "/cinematics/aura.mp4",
    accent: 1,
    demo: "aura",
  },
  {
    id: "nexus",
    index: "02",
    tech: ["FastAPI", "Next.js", "LangChain", "pgvector", "Groq", "Supabase"],
    liveUrl: "https://nexussss-two.vercel.app",
    codeUrl: "https://github.com/skayy47/nexus",
    poster: "/cinematics/nexus",
    video: null,
    accent: 3,
    demo: "nexus",
  },
  {
    id: "maestro",
    index: "03",
    tech: ["Next.js", "TypeScript", "Groq", "Tavily", "Framer Motion", "Vitest"],
    liveUrl: "https://maestro-lac-theta.vercel.app",
    codeUrl: "https://github.com/skayy47/maestro",
    poster: "/cinematics/maestro",
    video: null,
    accent: 2,
    demo: "maestro",
  },
];

export type GlanceBadge = "live" | "pfa" | "school";

export type GlanceCat = "ai" | "ml" | "bi";

export interface GlanceTile {
  id: string;
  /** Filter group in the index: AI & agents / Data & ML / BI. */
  cat: GlanceCat;
  name: string;
  outcome: string;
  metric: string;
  metricLabel: string;
  badge: GlanceBadge;
  /** Internal case study (/work/...) or an external repo. */
  href: string;
  wide?: boolean;
}

/** Web copy of the printed CV (variant A). No phone number: the page is public. */
export const CV_URL = "/cv/Oussama-Skia-CV.pdf";

export interface JourneyStep {
  year: string;
  title: string;
  place: string;
  note: string;
  kind: "edu" | "pivot" | "now";
}

/**
 * Copy for one project, in one reading lens.
 *
 * Technical says what the system IS; business says what it DOES for the reader.
 * Neither is a dumbed-down version of the other — they are two honest
 * descriptions of the same system, for readers who need different proof.
 */
export interface ProjectLensCopy {
  kicker: string;
  tagline: string;
  description: string;
  signature: string[];
  metrics: string[];
}

/** Per-lens hero copy. */
export interface HeroLens {
  roles: string[];
  title: { pre1: string; grad1: string; pre2: string; grad2: string };
  lines: string[];
}

export interface SiteContent {
  ui: {
    openLive: string;
    source: string;
    live: string;
    liveDemo: string;
    palette: string;
    langName: string;
    lensLabel: string;
    lensBusiness: string;
    lensTechnical: string;
    readMore: string;
    /** Label + one-line explainer for the lens control at the work head. */
    lensRead: string;
    lensHint: string;
    caseStudy: string;
    /** Cursor labels — uppercased in CSS, so written in sentence case here. */
    cursorOpen: string;
    cursorCase: string;
    readLess: string;
  };
  nav: { work: string; approach: string; journey: string; stack: string; services: string; contact: string; talk: string };
  hero: {
    business: HeroLens;
    technical: HeroLens;
    cta1: string;
    cta2: string;
    location: string;
  };
  approach: {
    eyebrow: string;
    title: { pre: string; grad: string };
    lead: string;
    pillars: { k: string; title: string; body: string }[];
    arcLabel: string;
    arc: string;
  };
  journey: { eyebrow: string; title: { pre: string; grad: string }; lead: string; steps: JourneyStep[] };
  work: { eyebrow: string; title: { pre: string; grad: string }; lead: Record<Lens, string> };
  /** Record<Lens, ...> so the types force both lenses, in both locales. */
  projects: Record<ProjectId, Record<Lens, ProjectLensCopy>>;
  demos: {
    /** The chips inside the AURA demo are editorial, not product chrome —
     *  "Grounded AI" means nothing to a business reader. */
    aura: Record<Lens, { tags: string[]; caption: string }>;
    nexus: {
      uploadLabel: string;
      filename: string;
      analyzingLabel: string;
      oneLiner: string;
      bullets: string[];
      chips: string[];
      chatLabel: string;
      retrieving: string;
      sources: string[];
      answer: string;
      citation: string;
      sceneLabels: string[];
      contQ: string;
      contDocA: string;
      contDocB: string;
      contReplyA: string;
      contReplyB: string;
      contLabel: string;
      contNote: string;
      contValA: string;
      contValB: string;
      gapQ: string;
      gapSearching: string;
      gapLabel: string;
      gapNote: string;
    };
    maestro: { missionLabel: string; mission: string; agentsLabel: string; agents: { name: string; role: string }[]; synth: string };
  };
  stack: { eyebrow: string; title: { pre: string; grad: string }; lead: string; groups: { group: string; items: string[] }[] };
  moreWork: { eyebrow: string; title: { pre: string; grad: string }; lead: string };
  more: { id: string; name: string; kicker: string; blurb: Record<Lens, string>; metric: string; tech: string[]; liveUrl: string; codeUrl?: string }[];
  stats: { value: string; label: string }[];
  contact: { eyebrow: string; title: { pre: string; grad: string }; lead: string; cta: string; cv: string };
  /** Who + what he wants, for a recruiter who just scanned the QR on the printed CV. */
  intro: {
    availability: string;
    school: string;
    cv: string;
    proofs: { value: number; label: string }[];
  };
  /** Every project in one screen: one true number each, tap for the case study. */
  glance: {
    eyebrow: string;
    title: { pre: string; grad: string };
    lead: string;
    badges: Record<GlanceBadge, string>;
    filterLabel: string;
    filters: Record<"all" | GlanceCat, string>;
    tiles: GlanceTile[];
  };
  dashboards: {
    eyebrow: string;
    title: { pre: string; grad: string };
    lead: string;
    badge: string;
    pipeline: string[];
    facts: { value: string; label: string }[];
    open: string;
    repo: string;
    auto: string;
    items: { id: string; tab: string; title: string; caption: string; metric: string; metricLabel: string }[];
  };
  dock: { label: string; cv: string; email: string };
  footer: { quote: string; built: string };
  systemsMap: {
    stages: { data: string; memory: string; agents: string };
    nodes: Record<ProjectId, { role: string; thesis: Record<Lens, string> }>;
  };
}

const STACK_GROUPS = (g: string[]) => g; // identity, keeps arrays terse

export const CONTENT: Record<Locale, SiteContent> = {
  /* ------------------------------------------------------------------ EN */
  en: {
    ui: { openLive: "Open live", source: "Source", live: "Live", liveDemo: "Live demo", palette: "Palette", langName: "EN", lensLabel: "View", lensBusiness: "Business", lensTechnical: "Technical", readMore: "Read more", readLess: "Show less", caseStudy: "Case study", cursorOpen: "Open live", cursorCase: "Case study", lensRead: "Read these as", lensHint: "The same three systems, described for whoever is reading." },
    systemsMap: {
      stages: { data: "DATA", memory: "MEMORY", agents: "AGENTS" },
      nodes: {
        aura: { role: "Data", thesis: { technical: "Wrangles any file format into clean, typed signal.", business: "Turns any file into numbers you can trust." } },
        nexus: { role: "Memory", thesis: { technical: "Production memory — retrieval that grounds, cites, and refuses.", business: "Remembers your documents — and shows where every answer came from." } },
        maestro: { role: "Agents", thesis: { technical: "Orchestrates multi-agent AI into verifiable deliverables.", business: "Turns a request into a finished piece of work." } },
      },
    },
    nav: { work: "Work", approach: "Dashboards", journey: "Journey", stack: "Stack", services: "Services", contact: "Contact", talk: "Let’s talk" },
    hero: {
      technical: {
        roles: ["AI / ML ENGINEER", "BUILDER OF PRODUCTION AI"],
        title: { pre1: "I build ", grad1: "AI systems", pre2: "that survive ", grad2: "production." },
        lines: [
          "Multi-agent systems — planned DAGs, not prompt chains.",
          "Hybrid RAG — retrieval that grounds, cites, and refuses.",
          "Pipelines that handle corrupted input and replan on failure.",
          "Every system shipped with a real, passing test suite.",
        ],
      },
      business: {
        roles: ["AI ENGINEER", "AI THAT ACTUALLY WORKS"],
        title: { pre1: "I build ", grad1: "AI", pre2: "that turns hours of work ", grad2: "into minutes." },
        lines: [
          "Turn any file into clear answers and a report — in minutes.",
          "Ask your documents anything — answers you can trust, with sources.",
          "Give it a task — AI agents research it and hand you the result.",
          "Built to run every day, not just in a demo.",
        ],
      },
      cta1: "View the work",
      cta2: "Get in touch",
      location: "Casablanca → the world",
    },
    approach: {
      eyebrow: "THE PHILOSOPHY",
      title: { pre: "Models hallucinate. ", grad: "Systems shouldn’t." },
      lead: "The model is the easy part.\n\nI build what runs around it — pipelines that handle corrupted input, retrieval that admits uncertainty, agents that replan when they fail. Every system I ship is designed around what happens when things go wrong, because in production, they always do.",
      pillars: [
        { k: "01", title: "Retrieval, any architecture", body: "Naive RAG to hybrid BM25 + dense with reranking. Contextual compression, HyDE, multi-query, self-RAG, RAGAS evaluation. I pick the right retrieval strategy for the constraint — not the default one." },
        { k: "02", title: "Agents, any pattern", body: "ReAct to Plan-and-Execute to multi-agent with typed contracts. Tool use, memory injection, failure recovery, output validation. From single-step chains to autonomous pipelines." },
        { k: "03", title: "Data, any format", body: "PDF, audio, video, tabular, scanned, semi-structured. OCR, chunking strategies, embedding selection, pipeline monitoring. Raw chaos to clean signal." },
      ],
      arcLabel: "the arc",
      arc: "AURA proved I can wrangle any data format. nexus proved I can build production memory systems. MAESTRO proves I can architect multi-agent AI at depth.",
    },
    journey: {
      eyebrow: "The journey",
      title: { pre: "A path forged ", grad: "through the detour." },
      lead: "Physics, then medicine in a war zone, then a hard pivot into computer science. Each detour added a layer the straight path never could.",
      steps: [
        { year: "2020", title: "Baccalauréat — Physical Sciences", place: "Boujaad, Morocco", note: "Foundation in physics and mathematics.", kind: "edu" },
        { year: "2021", title: "Russian language year", place: "Ukraine", note: "Preparatory year abroad — a new language, a new continent.", kind: "edu" },
        { year: "2021 – 2022", title: "General Medicine (English)", place: "Ukraine", note: "Studied medicine — interrupted and ended by the war.", kind: "pivot" },
        { year: "2022", title: "Return to Morocco — the pivot", place: "Casablanca", note: "Left medicine behind and chose technology. The real start.", kind: "pivot" },
        { year: "2022 – 2025", title: "Licence — Computer Science", place: "Mundiapolis · Cloud Computing & Security", note: "Bachelor’s in CS, specialising in cloud computing and security.", kind: "edu" },
        { year: "2025", title: "AI & Cloud Engineering Intern", place: "B-AGILE, Casablanca", note: "3 months (Jun–Aug): built and deployed a cloud-native AI microservice on Google Cloud — Python, Docker, CI/CD.", kind: "edu" },
        { year: "2026 – 2027", title: "Engineering — final year", place: "ISGA, Casablanca", note: "UrbanSense, the real-time digital twin, defended Sept 2026 (jury: “excellent work”). 4–6 month PFE from early February 2027.", kind: "edu" },
        { year: "2027", title: "Ingénieur d’État — AI & Big Data", place: "Graduating", note: "State engineering degree in Artificial Intelligence & Big Data.", kind: "now" },
      ],
    },
    work: {
      eyebrow: "Selected work",
      title: { pre: "Three production systems. ", grad: "Live, tested, documented." },
      lead: {
        technical: "Each one is deployed and clickable. The visual in every card is a live, working illustration — and one click opens the real app.",
        business: "Each one is live and clickable. The picture in every card is the real thing running — one click opens the app itself.",
      },
    },
    projects: {
      aura: {
        technical: {
          kicker: "Universal Data Engine",
          tagline: "Ingest any file → clean → explore → AI chat → branded report. Five minutes, not five hours.",
          description:
            "A full-stack data intelligence platform. Drop any CSV, XLSX, JSON or Parquet and AURA infers what each column actually is — identifier, measure, dimension, temporal — runs an 8-step cleaning pipeline, builds an archetype-aware explore, answers grounded questions in EN/FR, and exports a fully bilingual (EN/FR) branded PDF report — labels, AI executive summary, insights, charts, and number/date formatting all follow the locale.",
          signature: [
            "Semantic column-role inference — knows an identifier from a measure",
            "Provider cascade — Gemini → Groq live, OpenAI & Claude pluggable, silent auto-fallback",
            "Grounded AI chat — pre-computed findings injected as AUTHORITATIVE, numbers cited from the real dataframe",
            "Smart deduplication — identifier columns excluded so near-duplicates are actually caught",
            "Branded PDF via Playwright + Jinja2 with server-side SVG charts",
            "Bilingual EN/FR with SSE streaming end-to-end",
          ],
          metrics: ["55-check E2E", "EN / FR", "Live"],
        },
        business: {
          kicker: "From a messy file to a finished report",
          tagline: "Drop in a spreadsheet. Get back a clean analysis and a branded PDF — in about five minutes.",
          description:
            "Most teams lose the first hour of any analysis just cleaning the file — fixing dates, hunting duplicates, working out which column means what. AURA does that part for you. Upload a spreadsheet or an export from any system, and it works out what your data actually contains, tidies it up, shows you what stands out, answers questions about it in plain language, and hands you a finished report you can send to a client or a board — in English or French.",
          signature: [
            "Upload a spreadsheet or export — no setup, no template to fill in",
            "It works out what each column means, so the numbers it gives you make sense",
            "Duplicates and broken rows are cleaned before anything is measured",
            "Ask questions in plain language and get answers drawn from your actual file",
            "A finished, branded PDF at the end — not a screen you have to copy from",
            "Everything works identically in English and in French",
          ],
          metrics: ["~5 minutes, not 5 hours", "English & French", "Live"],
        },
      },
      nexus: {
        technical: {
          kicker: "Production RAG Engine",
          tagline: "Upload any of 15 formats — instant AI summary, then grounded answers with claim-level source verification.",
          description:
            "A production-grade Retrieval-Augmented Generation system supporting 15 document formats — PDF, DOCX, XLSX, PPTX, CSV, and more. On upload, an AI auto-summary fires instantly: a one-liner, 4 insight bullets, and 3 clickable question chips that fire directly into chat. Hybrid BM25 + pgvector retrieval with RRF reranking, claim-level answer grounding, contradiction detection and confidence gating — every fact is traceable to a source, and low-confidence answers refuse instead of hallucinating.",
          signature: [
            "Hybrid retrieval — BM25 + semantic + RRF reranking",
            "Answer grounding — claim-level source verification",
            "Contradiction radar + confidence gating (dual-gate refusal)",
            "Citation injection — every fact traceable to its document",
            "Auto-summary on upload — one-liner, 4 bullets, 3 clickable question chips",
            "15 document formats — PDF, DOCX, XLSX, PPTX, CSV, JSON and more",
          ],
          metrics: ["147 tests", "15 formats", "Live"],
        },
        business: {
          kicker: "Ask your documents anything",
          tagline: "Upload contracts, reports, a folder of PDFs — get answers you can trust, with the source shown on every one.",
          description:
            "The problem with asking AI about your documents is not getting an answer — it is knowing whether the answer is real. nexus shows you the source behind every sentence it gives you, so you can check it in seconds. It reads 15 kinds of file, summarises each one the moment you upload it, flags when two documents contradict each other, and — this is the important part — says it does not know rather than inventing something when your documents do not contain the answer.",
          signature: [
            "Upload PDFs, Word files, spreadsheets, slide decks — 15 formats in total",
            "Every answer shows the document and passage it came from",
            "It tells you when two of your documents disagree with each other",
            "When your documents do not hold the answer, it says so instead of guessing",
            "An instant summary the moment a document lands, with suggested questions",
            "Built for a real document library, not a single demo file",
          ],
          metrics: ["Every answer sourced", "15 file types", "Live"],
        },
      },
      maestro: {
        technical: {
          kicker: "Multi-Agent Command Center",
          tagline: "A mission in, a verifiable deliverable out — orchestrated live.",
          description:
            "A living neural orchestra. An LLM orchestrator reads a mission, plans a DAG of specialist agents — Research, Data, Automation — runs them as a live SSE pipeline streaming every step, and synthesizes one verifiable deliverable: sourced market briefs, real CSV statistics, importable n8n workflow JSON.",
          signature: [
            "LLM-planned multi-agent DAG — agent selection + execution order",
            "Live SSE pipeline — streams every agent’s thinking in real time",
            "Real Tavily search — URLs injected from the API, never invented",
            "Deterministic n8n compiler — valid importable workflows, not LLM JSON",
            "Model fallback chain + warmed showcase replay for reliability",
          ],
          metrics: ["84/84 tests", "SSE", "Live"],
        },
        business: {
          kicker: "Describe the job, get the deliverable",
          tagline: "Write what you need in one sentence. A team of AI specialists researches it and hands back something you can use.",
          description:
            "Ask for something like “scan the EV market and draft an outreach plan”, and MAESTRO works out which specialists the job needs, then puts them to work: one researches the web and keeps the links, one works the numbers into a spreadsheet, one builds the automation you would otherwise wire up by hand. You watch each of them work, live, and what comes back is a finished brief with real sources — not a wall of text you still have to verify.",
          signature: [
            "One sentence in — it decides what the job actually requires",
            "You watch each specialist work rather than waiting on a spinner",
            "Sources are real links it fetched, never invented citations",
            "Comes back as a brief, a spreadsheet and a ready-to-run automation",
            "Keeps working when a provider is slow or down",
          ],
          metrics: ["One sentence in", "Real, checkable sources", "Live"],
        },
      },
    },
    demos: {
      aura: {
        technical: { tags: ["Ingest any file", "Clean · 8 steps", "Explore", "Grounded AI"], caption: "any file → insight" },
        business: { tags: ["Any file in", "Cleaned for you", "See what stands out", "Answers from your data"], caption: "any file → a finished report" },
      },
      nexus: {
        uploadLabel: "Document uploaded",
        filename: "annual-report.pdf",
        analyzingLabel: "Analyzing · Groq GPT-OSS 120B",
        oneLiner: "FY2024: revenue up 18%, EBITDA margin at 24%.",
        bullets: [
          "Q4 revenue $4.2M — record quarter",
          "3 new enterprise contracts signed",
          "Headcount grew 42 → 61",
        ],
        chips: ["What drove Q4 revenue?", "Headcount breakdown?", "Key risks?"],
        chatLabel: "nexus · chat",
        retrieving: "Retrieving · hybrid BM25 + vector",
        sources: ["annual-report.pdf §Revenue", "annual-report.pdf §Q4"],
        answer: "Q4 revenue reached $4.2M, driven by three new enterprise contracts signed in October–November. Expansion within existing accounts added a further 8% on top.",
        citation: "annual-report.pdf p.14 ¶2",
        sceneLabels: ["Auto-Summary", "Source Attribution", "Contradiction Radar", "Knowledge Gaps"],
        contQ: "What's the remote-work policy? How many days per week?",
        contDocA: "TechCorp_HR_Policy_2023.pdf",
        contDocB: "TechCorp_HR_Policy_2024.pdf",
        contReplyA: "The 2024 policy allows up to 2 days/week [TechCorp_HR_Policy_2024 · p.1].",
        contReplyB: "The 2023 policy allowed up to 3 days/week [TechCorp_HR_Policy_2023 · p.1].",
        contLabel: "Contradiction detected · medium severity",
        contNote: "These two policies diverge on the remote-work limit. The 2024 version seems more recent and could supersede the 2023 policy.",
        contValA: "up to 3 days / week",
        contValB: "up to 2 days / week",
        gapQ: "What was the Q1 2025 revenue?",
        gapSearching: "Searching corpus · 0 results",
        gapLabel: "Knowledge gap detected",
        gapNote: "No document in your corpus covers Q1 2025 financial data.",
      },
      maestro: {
        missionLabel: "Mission",
        mission: "Scan the EV market and draft an outreach plan.",
        agentsLabel: "Orchestrating agents",
        agents: [
          { name: "Research", role: "Tavily · 8 sources" },
          { name: "Data", role: "CSV · live stats" },
          { name: "Automation", role: "n8n · workflow" },
        ],
        synth: "Executive brief ready",
      },
    },
    stack: {
      eyebrow: "The stack",
      title: { pre: "The tools that ", grad: "ship real systems." },
      lead: "From the AI layer down to cloud, MLOps and data engineering — the stack hiring teams actually look for.",
      groups: [
        { group: "Languages", items: STACK_GROUPS(["Python", "TypeScript", "SQL", "JavaScript", "Bash"]) },
        { group: "AI · LLMs · Agents", items: STACK_GROUPS(["Groq", "Gemini", "Claude API", "OpenAI API", "LangChain", "RAG", "Multi-Agent", "Hugging Face"]) },
        { group: "ML · Data Science", items: STACK_GROUPS(["PyTorch", "TensorFlow", "scikit-learn", "Pandas", "NumPy", "XGBoost", "LightGBM", "SHAP"]) },
        { group: "MLOps · Pipelines", items: STACK_GROUPS(["MLflow", "Airflow", "Docker", "Kubernetes", "CI/CD"]) },
        { group: "Cloud · DevOps", items: STACK_GROUPS(["GCP", "AWS", "GitHub Actions", "Vercel", "Hugging Face Spaces"]) },
        { group: "Data · Vectors", items: STACK_GROUPS(["PostgreSQL", "Spark", "Kafka", "Supabase", "pgvector", "MongoDB", "InfluxDB"]) },
        { group: "Backend · Frontend", items: STACK_GROUPS(["FastAPI", "Node.js", "Next.js", "React", "Tailwind"]) },
        { group: "Design · UI/UX", items: STACK_GROUPS(["Figma", "UI / UX", "Design Systems", "Framer", "Wireframing", "Accessibility", "Responsive"]) },
      ],
    },
    moreWork: {
      eyebrow: "More projects",
      title: { pre: "Beyond the flagships — ", grad: "data, ML, BI." },
      lead: "Projects that round out the picture: a real-time streaming digital twin, time-series forecasting, risk modelling and business intelligence.",
    },
    more: [
      {
        id: "urbansense",
        name: "UrbanSense — real-time traffic twin",
        kicker: "Streaming · Forecasting · Evaluated AI",
        blurb: {
          technical:
            "Final-year team project (4 engineers) on Casablanca’s real road network (OSM), with METR-LA traffic dynamics replayed and labelled, and live TomTom ingestion as a second source: Kafka + Spark Structured Streaming into InfluxDB/MongoDB, a GRU seq2seq forecaster with split-conformal uncertainty (88.5% coverage at 90% nominal), a false-data-injection detector with its blind spot published, and a bilingual assistant evaluated on a 34-question golden set that rejected two LLMs for inventing numbers. The team shipped it with a Next.js + deck.gl console on top.",
          business:
            "A real-time traffic platform built by a team of four on Casablanca’s road network: 15-minute forecasts with an honest confidence range (traffic patterns replayed from a public dataset), tampered-sensor detection, and an assistant that answers in French or English without making numbers up. Defended in September 2026; the jury called it “excellent work”.",
        },
        metric: "p95 870 ms · MAE 3.07 · 88.5% coverage",
        tech: ["Kafka", "Spark", "PyTorch", "Next.js", "deck.gl"],
        liveUrl: "https://urbansense-console.vercel.app",
        codeUrl: "https://github.com/skayy47/urbansense-showcase",
      },
      {
        id: "walmart",
        name: "Walmart Sales Forecasting",
        kicker: "Time-Series BI + ML",
        blurb:
{
          technical:
            "End-to-end weekly-sales forecasting across 45 stores — five models benchmarked (Prophet, Prophet + regressors, XGBoost with and without feature engineering, SARIMAX), Optuna-tuned with TimeSeriesSplit CV, a 4-page Power BI report and a 5-page Streamlit app.",
          business:
            "Predicts next week’s sales for 45 stores, store by store, within about 2% of what actually happens — with a dashboard a manager can read without help.",
        },
        metric: "2.17% MAPE · Prophet",
        tech: ["Prophet", "XGBoost", "Optuna", "Power BI", "Streamlit"],
        liveUrl: "https://walmart-sales-forecasting-skay.streamlit.app",
        codeUrl: "https://github.com/skayy47/walmart-sales-forecasting",
      },
      {
        id: "credit",
        name: "Credit Risk Prediction",
        kicker: "Production ML · Calibrated PD",
        blurb:
{
          technical:
            "Default-risk scoring on 307K applicants — LightGBM on 153 features (31 engineered from the bureau / credit-history tables), SHAP explainability, isotonic-calibrated probabilities, Gini/KS metrics, and an interactive threshold simulator. Config-driven CLI pipeline with 19 pytest tests. Not a notebook: a validated, calibrated scoring engine.",
          business:
            "Scores how likely a loan applicant is to default, on 307,000 real applications — and explains which factors drove each score, so a decision can be justified to a regulator or a customer.",
        },
        metric: "0.775 AUC · Gini 0.550 · calibrated Brier 0.067",
        tech: ["LightGBM", "SHAP", "Optuna", "scikit-learn", "Streamlit"],
        liveUrl: "https://credit-risk-prediction-skay.streamlit.app",
        codeUrl: "https://github.com/skayy47/credit-risk-prediction",
      },
    ],
    stats: [
      { value: "3", label: "production systems, live" },
      { value: "84/84", label: "MAESTRO tests green" },
      { value: "147", label: "nexus tests passing" },
      { value: "EN · FR", label: "bilingual by default" },
    ],
    contact: {
      eyebrow: "Contact",
      title: { pre: "Let’s build something\n", grad: "that actually ships." },
      lead: "Looking for a 4–6 month end-of-study internship (PFE) from early February 2027, then AI / ML engineering roles. Based in Casablanca, open to relocation in Morocco and abroad.",
      cta: "Get in touch",
      cv: "Download CV",
    },
    intro: {
      availability: "Open to a 4–6 month final-year internship (PFE) · from February 2027",
      school: "Big Data & AI engineering student · ISGA Casablanca",
      cv: "Download CV",
      proofs: [
        { value: 6, label: "AI & data apps live" },
        { value: 231, label: "automated tests" },
        { value: 3, label: "months AI & cloud internship" },
      ],
    },
    glance: {
      eyebrow: "At a glance",
      title: { pre: "Seven projects, ", grad: "one true number each." },
      lead: "Every figure below is measured and matches my CV. Tap a project for the full case study.",
      badges: { live: "Live", pfa: "Final-year project", school: "ISGA project" },
      filterLabel: "Filter projects",
      filters: { all: "All", ai: "AI & agents", ml: "Data & ML", bi: "BI" },
      tiles: [
        { id: "nexus", cat: "ai", name: "nexus", outcome: "AI assistant that answers from a company’s documents and cites its sources.", metric: "0.90", metricLabel: "context recall · 147 tests", badge: "live", href: "/work/nexus" },
        { id: "maestro", cat: "ai", name: "MAESTRO", outcome: "Multi-agent platform: one request in, finished work out.", metric: "84/84", metricLabel: "tests passing", badge: "live", href: "/work/maestro" },
        { id: "aura", cat: "ai", name: "AURA", outcome: "Ask questions about any data file in plain English or French.", metric: "55/55", metricLabel: "end-to-end checks", badge: "live", href: "/work/aura" },
        { id: "credit", cat: "ml", name: "Credit risk", outcome: "Calibrated, explainable default score on 307,000 loan files.", metric: "0.775", metricLabel: "AUC · Brier 0.067", badge: "live", href: "/work/credit" },
        { id: "walmart", cat: "ml", name: "Walmart sales", outcome: "Weekly sales forecast for 45 stores + a 4-page Power BI report.", metric: "2.17 %", metricLabel: "error (MAPE)", badge: "live", href: "/work/walmart" },
        { id: "urbansense", cat: "ml", name: "UrbanSense", outcome: "Real-time traffic digital twin: streaming + 15-minute forecast.", metric: "< 0.87 s", metricLabel: "for 95 % of messages", badge: "pfa", href: "/work/urbansense" },
        { id: "bi", cat: "bi", name: "La loterie de la pluie", outcome: "Full BI chain: SSIS → SQL Server star schema → Tableau, 19 countries.", metric: "4.2 M", metricLabel: "rows · 18/18 quality checks", badge: "school", href: "#dashboards", wide: true },
      ],
    },
    dashboards: {
      eyebrow: "Business intelligence · Tableau",
      title: { pre: "La loterie de la pluie: ", grad: "five dashboards, one question." },
      lead: "Does rain decide the harvest? A full BI chain on 19 Mediterranean countries: SSIS loads FAO, World Bank and ministry data into a SQL Server star schema, and five Tableau dashboards tell the story. Team project at ISGA.",
      badge: "Team project · ISGA",
      pipeline: ["SSIS · 8 packages", "SQL Server · star schema", "Tableau · 5 dashboards + story"],
      facts: [
        { value: "4.2 M", label: "rows in the warehouse" },
        { value: "18/18", label: "quality checks passing" },
        { value: "19", label: "countries compared" },
      ],
      open: "Open full size",
      repo: "See the code on GitHub",
      auto: "Plays by itself. Tap a tab to take over.",
      items: [
        { id: "d1", tab: "The shock", title: "A harvest that collapses in one season", caption: "Morocco’s wheat by campaign; dry years in ochre.", metric: "−66 %", metricLabel: "Morocco wheat, 8.07 Mt → 2.73 Mt in one year" },
        { id: "d2", tab: "The map", title: "Morocco: 2nd most unstable harvest of 19", caption: "Wheat volatility on a map of 19 countries, ranked live.", metric: "68.3", metricLabel: "Morocco’s volatility, vs 7.9 for Egypt" },
        { id: "d3", tab: "The why", title: "The more rain varies, the more the harvest is a lottery", caption: "Rain variability × wheat volatility; bubble size = irrigated land.", metric: "r = 0.66", metricLabel: "rain variability vs wheat volatility, 19 countries" },
        { id: "d4", tab: "Explore", title: "Pick a crop, pick a country", caption: "Production and price on a dual axis, plus the yields of all 19 countries.", metric: "2,731,123 t", metricLabel: "Morocco’s 2016 wheat, read live from the warehouse" },
        { id: "d5", tab: "Data quality", title: "Numbers you can check", caption: "FAO vs Moroccan ministry figures, FAO quality codes, the last SSIS run.", metric: "120", metricLabel: "cross-checks · 108 identical · 3 flagged · 8/8 packages OK" },
      ],
    },
    dock: { label: "Quick contact", cv: "CV", email: "Email" },
    footer: { quote: "“Every artifact is verifiable. Every system ships.”", built: "Built with Next.js · React Three Fiber · GSAP" },
  },

  /* ------------------------------------------------------------------ FR */
  fr: {
    ui: { openLive: "Voir en ligne", source: "Code", live: "En ligne", liveDemo: "Démo live", palette: "Palette", langName: "FR", lensLabel: "Vue", lensBusiness: "Métier", lensTechnical: "Technique", readMore: "Lire plus", readLess: "Réduire", caseStudy: "Étude de cas", cursorOpen: "Voir en ligne", cursorCase: "Étude de cas", lensRead: "Lire ces projets en", lensHint: "Les mêmes trois systèmes, décrits selon qui les lit." },
    systemsMap: {
      stages: { data: "DONNÉE", memory: "MÉMOIRE", agents: "AGENTS" },
      nodes: {
        aura: { role: "Donnée", thesis: { technical: "Transforme tout fichier en signal propre et typé.", business: "Transforme n’importe quel fichier en chiffres fiables." } },
        nexus: { role: "Mémoire", thesis: { technical: "Mémoire de production — une récupération qui ancre, cite et refuse.", business: "Retient vos documents — et montre d’où vient chaque réponse." } },
        maestro: { role: "Agents", thesis: { technical: "Orchestre une IA multi-agents en livrables vérifiables.", business: "Transforme une demande en travail fini." } },
      },
    },
    nav: { work: "Projets", approach: "Dashboards", journey: "Parcours", stack: "Stack", services: "Services", contact: "Contact", talk: "Discutons" },
    hero: {
      technical: {
        roles: ["INGÉNIEUR IA / ML", "BÂTISSEUR D’IA EN PRODUCTION"],
        title: { pre1: "Je conçois des ", grad1: "systèmes d’IA", pre2: "taillés pour la ", grad2: "production." },
        lines: [
          "Systèmes multi-agents — des DAG planifiés, pas des chaînes de prompts.",
          "RAG hybride — une récupération qui ancre, cite et refuse.",
          "Des pipelines qui gèrent l’entrée corrompue et replanifient en cas d’échec.",
          "Chaque système livré avec une vraie suite de tests.",
        ],
      },
      business: {
        roles: ["INGÉNIEUR IA", "DE L’IA QUI MARCHE VRAIMENT"],
        title: { pre1: "Je crée de l’", grad1: "IA", pre2: "qui transforme les heures ", grad2: "en minutes." },
        lines: [
          "Transformez n’importe quel fichier en réponses claires — en minutes.",
          "Interrogez vos documents — des réponses fiables, avec les sources.",
          "Donnez une tâche — des agents IA la traitent et vous rendent le résultat.",
          "Conçu pour tourner tous les jours, pas juste en démo.",
        ],
      },
      cta1: "Voir les projets",
      cta2: "Me contacter",
      location: "Casablanca → le monde",
    },
    approach: {
      eyebrow: "LA PHILOSOPHIE",
      title: { pre: "Les modèles hallucinent. ", grad: "Les systèmes, non." },
      lead: "Le modèle est la partie facile.\n\nJe construis ce qui l’entoure — des pipelines qui gèrent les données corrompues, une récupération qui reconnaît l’incertitude, des agents qui replanifient quand ils échouent. Chaque système que je livre est conçu pour gérer ce qui se passe mal, parce qu’en production, ça arrive toujours.",
      pillars: [
        { k: "01", title: "Récupération, toute architecture", body: "RAG naïf à BM25 + dense hybride avec reranking. Compression contextuelle, HyDE, multi-requête, self-RAG, évaluation RAGAS. Je choisis la bonne stratégie de récupération pour la contrainte — pas celle par défaut." },
        { k: "02", title: "Agents, tout pattern", body: "ReAct à Plan-and-Execute à multi-agent avec contrats typés. Utilisation d’outils, injection mémoire, récupération après défaut, validation de sortie. Des chaînes pas-à-pas aux pipelines autonomes." },
        { k: "03", title: "Données, tout format", body: "PDF, audio, vidéo, tabulaire, scanné, semi-structuré. OCR, stratégies de chunking, sélection d’embeddings, monitoring des pipelines. Du chaos brut au signal propre." },
      ],
      arcLabel: "la trajectoire",
      arc: "AURA a prouvé que je maîtrise n’importe quel format de données. nexus a prouvé que je sais bâtir des systèmes de mémoire en production. MAESTRO prouve que j’architecture de l’IA multi-agents en profondeur.",
    },
    journey: {
      eyebrow: "Le parcours",
      title: { pre: "Une trajectoire forgée ", grad: "par le détour." },
      lead: "La physique, puis la médecine en zone de guerre, puis un virage net vers l’informatique. Chaque détour a ajouté une couche que la ligne droite n’aurait jamais offerte.",
      steps: [
        { year: "2020", title: "Baccalauréat — Sciences Physiques", place: "Boujaad, Maroc", note: "Bases en physique et mathématiques.", kind: "edu" },
        { year: "2021", title: "Année de langue russe", place: "Ukraine", note: "Année préparatoire à l’étranger — une nouvelle langue, un nouveau continent.", kind: "edu" },
        { year: "2021 – 2022", title: "Médecine générale (anglais)", place: "Ukraine", note: "Études de médecine — interrompues et stoppées par la guerre.", kind: "pivot" },
        { year: "2022", title: "Retour au Maroc — le virage", place: "Casablanca", note: "J’ai quitté la médecine pour la technologie. Le vrai départ.", kind: "pivot" },
        { year: "2022 – 2025", title: "Licence — Informatique", place: "Mundiapolis · Cloud Computing & Sécurité", note: "Licence en informatique, option cloud computing et sécurité.", kind: "edu" },
        { year: "2025", title: "Stagiaire Ingénierie IA & Cloud", place: "B-AGILE, Casablanca", note: "3 mois (juin–août) : conception et déploiement d’un microservice IA sur Google Cloud — Python, Docker, CI/CD.", kind: "edu" },
        { year: "2026 – 2027", title: "Cycle ingénieur — dernière année", place: "ISGA, Casablanca", note: "UrbanSense, jumeau numérique temps réel, soutenu en sept. 2026 (jury : « excellent work »). PFE de 4 à 6 mois à partir de début février 2027.", kind: "edu" },
        { year: "2027", title: "Ingénieur d’État — IA & Big Data", place: "Diplomation", note: "Diplôme d’ingénieur d’État en Intelligence Artificielle & Big Data.", kind: "now" },
      ],
    },
    work: {
      eyebrow: "Projets choisis",
      title: { pre: "Trois systèmes en production. ", grad: "En ligne, testés, documentés." },
      lead: {
        technical: "Chacun est déployé et cliquable. Le visuel de chaque carte est une illustration vivante et fonctionnelle — et un clic ouvre la vraie application.",
        business: "Chacun est en ligne et cliquable. L’image de chaque carte est l’application réelle en train de tourner — un clic l’ouvre pour de vrai.",
      },
    },
    projects: {
      aura: {
        technical: {
          kicker: "Moteur de Données Universel",
          tagline: "Importez n’importe quel fichier → nettoyage → exploration → chat IA → rapport de marque. Cinq minutes, pas cinq heures.",
          description:
            "Une plateforme d’intelligence des données full-stack. Déposez un CSV, XLSX, JSON ou Parquet et AURA déduit ce qu’est réellement chaque colonne — identifiant, mesure, dimension, temporel — exécute un pipeline de nettoyage en 8 étapes, construit une exploration adaptée, répond à des questions ancrées en EN/FR et exporte un rapport PDF de marque entièrement bilingue EN/FR — libellés, résumé exécutif IA, constats, graphiques et formats de nombres/dates suivent la langue.",
          signature: [
            "Inférence sémantique des rôles de colonnes — distingue un identifiant d’une mesure",
            "Cascade de fournisseurs — Gemini → Groq en ligne, OpenAI & Claude branchables, bascule silencieuse",
            "Chat IA ancré — résultats pré-calculés injectés comme AUTORITÉ, chiffres exacts cités",
            "Déduplication intelligente — colonnes identifiants exclues pour détecter les vrais doublons",
            "PDF de marque via Playwright + Jinja2 avec graphiques SVG côté serveur",
            "Bilingue EN/FR avec streaming SSE de bout en bout",
          ],
          metrics: ["55 contrôles E2E", "EN / FR", "En ligne"],
        },
        business: {
          kicker: "D’un fichier en désordre à un rapport fini",
          tagline: "Déposez un tableur. Récupérez une analyse propre et un PDF à votre image — en cinq minutes environ.",
          description:
            "La première heure d’une analyse part presque toujours dans le nettoyage du fichier : corriger les dates, traquer les doublons, comprendre ce que veut dire chaque colonne. AURA s’en charge. Déposez un tableur ou un export venu de n’importe quel logiciel : l’outil comprend ce que contient vraiment votre fichier, le remet en ordre, met en évidence ce qui sort du lot, répond à vos questions en langage courant, et vous rend un rapport fini, prêt à envoyer à un client ou à un comité — en français ou en anglais.",
          signature: [
            "Déposez un tableur ou un export — aucune configuration, aucun modèle à remplir",
            "L’outil comprend le sens de chaque colonne, donc les chiffres rendus ont du sens",
            "Doublons et lignes cassées sont nettoyés avant toute mesure",
            "Posez vos questions en langage courant, les réponses viennent de votre fichier",
            "Un PDF fini et à votre image à la fin — pas un écran à recopier",
            "Tout fonctionne à l’identique en français et en anglais",
          ],
          metrics: ["~5 minutes, pas 5 heures", "Français & anglais", "En ligne"],
        },
      },
      nexus: {
        technical: {
          kicker: "Moteur RAG de Production",
          tagline: "Importez l’un des 15 formats — résumé IA instantané, puis réponses ancrées avec vérification source par affirmation.",
          description:
            "Un système de génération augmentée par récupération de niveau production, supportant 15 formats de documents — PDF, DOCX, XLSX, PPTX, CSV et plus. À l’import, un résumé IA se génère instantanément : une phrase clé, 4 bullets d’analyse et 3 puces de questions cliquables qui s’envoient directement dans le chat. Récupération hybride BM25 + pgvector avec reranking RRF, ancrage des réponses au niveau de chaque affirmation, détection de contradictions et filtrage par confiance — chaque fait est traçable jusqu’à sa source, et les réponses peu fiables sont écartées plutôt qu’inventées.",
          signature: [
            "Récupération hybride — BM25 + sémantique + reranking RRF",
            "Ancrage des réponses — vérification au niveau de chaque affirmation",
            "Radar de contradictions + filtrage par confiance (double refus)",
            "Injection de citations — chaque fait traçable jusqu’à son document",
            "Résumé auto à l’import — phrase clé, 4 bullets, 3 puces de questions cliquables",
            "15 formats de documents — PDF, DOCX, XLSX, PPTX, CSV, JSON et plus",
          ],
          metrics: ["147 tests", "15 formats", "En ligne"],
        },
        business: {
          kicker: "Interrogez vos documents",
          tagline: "Importez des contrats, des rapports, un dossier de PDF — obtenez des réponses fiables, chacune avec sa source affichée.",
          description:
            "Le problème, quand on interroge une IA sur ses documents, n’est pas d’obtenir une réponse : c’est de savoir si elle est vraie. nexus affiche la source derrière chaque phrase qu’il vous donne, vérifiable en quelques secondes. Il lit 15 types de fichiers, résume chacun dès l’import, signale quand deux documents se contredisent, et — c’est le point essentiel — dit qu’il ne sait pas plutôt que d’inventer lorsque la réponse ne se trouve pas dans vos documents.",
          signature: [
            "Importez PDF, Word, tableurs, présentations — 15 formats au total",
            "Chaque réponse affiche le document et le passage dont elle provient",
            "Il vous signale quand deux de vos documents se contredisent",
            "Quand vos documents n’ont pas la réponse, il le dit au lieu de deviner",
            "Un résumé instantané dès qu’un document arrive, avec des questions suggérées",
            "Conçu pour une vraie base documentaire, pas pour un fichier de démonstration",
          ],
          metrics: ["Chaque réponse sourcée", "15 types de fichiers", "En ligne"],
        },
      },
      maestro: {
        technical: {
          kicker: "Centre de Commande Multi-Agents",
          tagline: "Une mission en entrée, un livrable vérifiable en sortie — orchestré en direct.",
          description:
            "Un orchestre neuronal vivant. Un orchestrateur LLM lit une mission, planifie un DAG d’agents spécialisés — Recherche, Données, Automatisation — les exécute en pipeline SSE en direct, et synthétise un livrable vérifiable : briefs de marché sourcés, vraies statistiques CSV, workflow n8n importable.",
          signature: [
            "DAG multi-agents planifié par LLM — sélection et ordre d’exécution",
            "Pipeline SSE en direct — diffuse le raisonnement de chaque agent en temps réel",
            "Vraie recherche Tavily — URLs injectées depuis l’API, jamais inventées",
            "Compilateur n8n déterministe — workflows valides et importables, pas du JSON LLM",
            "Chaîne de repli des modèles + relecture préchauffée pour la fiabilité",
          ],
          metrics: ["84/84 tests", "SSE", "En ligne"],
        },
        business: {
          kicker: "Décrivez la tâche, recevez le livrable",
          tagline: "Écrivez ce qu’il vous faut en une phrase. Une équipe de spécialistes IA s’en charge et vous rend un résultat exploitable.",
          description:
            "Demandez par exemple « analyser le marché des véhicules électriques et rédiger un plan de prospection » : MAESTRO détermine quels spécialistes la tâche exige, puis les met au travail — l’un cherche sur le web et conserve les liens, l’un met les chiffres en tableur, l’un construit l’automatisation que vous auriez câblée à la main. Vous les regardez travailler en direct, et ce qui revient est un brief fini avec de vraies sources — pas un mur de texte qu’il faut encore vérifier.",
          signature: [
            "Une phrase en entrée — l’outil détermine ce que la tâche exige vraiment",
            "Vous voyez chaque spécialiste travailler au lieu d’attendre devant un loader",
            "Les sources sont de vrais liens récupérés, jamais des citations inventées",
            "Vous recevez un brief, un tableur et une automatisation prête à lancer",
            "Continue de fonctionner quand un fournisseur ralentit ou tombe",
          ],
          metrics: ["Une phrase en entrée", "Sources réelles, vérifiables", "En ligne"],
        },
      },
    },
    demos: {
      aura: {
        technical: { tags: ["Tout fichier", "Nettoyage · 8 étapes", "Exploration", "IA ancrée"], caption: "tout fichier → insight" },
        business: { tags: ["N’importe quel fichier", "Nettoyé pour vous", "Ce qui sort du lot", "Réponses tirées de vos données"], caption: "tout fichier → un rapport fini" },
      },
      nexus: {
        uploadLabel: "Document importé",
        filename: "rapport-annuel.pdf",
        analyzingLabel: "Analyse · Groq GPT-OSS 120B",
        oneLiner: "2024 : CA +18 %, marge EBITDA à 24 %.",
        bullets: [
          "T4 : 4,2 M€ — trimestre record",
          "3 nouveaux contrats entreprise signés",
          "Effectif passé de 42 à 61",
        ],
        chips: ["Moteurs du T4 ?", "Répartition effectif ?", "Risques clés ?"],
        chatLabel: "nexus · chat",
        retrieving: "Récupération · BM25 + vectoriel",
        sources: ["rapport-annuel.pdf §CA", "rapport-annuel.pdf §T4"],
        answer: "Le T4 atteint 4,2 M€, porté par trois nouveaux contrats entreprise signés en octobre–novembre. L'expansion sur les comptes existants a contribué 8 % supplémentaires.",
        citation: "rapport-annuel.pdf p.14 ¶2",
        sceneLabels: ["Résumé automatique", "Attribution sources", "Radar contradictions", "Lacunes"],
        contQ: "Quelle est la politique de télétravail ? Combien de jours par semaine ?",
        contDocA: "TechCorp_HR_Policy_2023.pdf",
        contDocB: "TechCorp_HR_Policy_2024.pdf",
        contReplyA: "La politique 2024 autorise jusqu'à 2 jours/semaine [TechCorp_HR_Policy_2024 · p.1].",
        contReplyB: "La version 2023 autorisait jusqu'à 3 jours/semaine [TechCorp_HR_Policy_2023 · p.1].",
        contLabel: "Contradiction détectée · gravité moyenne",
        contNote: "Ces deux politiques divergent sur la limite de télétravail. La version 2024 semble plus récente et pourrait remplacer la politique 2023.",
        contValA: "jusqu'à 3 jours / semaine",
        contValB: "jusqu'à 2 jours / semaine",
        gapQ: "Quel était le CA du T1 2025 ?",
        gapSearching: "Recherche dans le corpus · 0 résultat",
        gapLabel: "Lacune de connaissances",
        gapNote: "Aucun document de votre corpus ne couvre le T1 2025.",
      },
      maestro: {
        missionLabel: "Mission",
        mission: "Analyse le marché des VE et rédige un plan d’approche.",
        agentsLabel: "Agents orchestrés",
        agents: [
          { name: "Recherche", role: "Tavily · 8 sources" },
          { name: "Données", role: "CSV · stats live" },
          { name: "Automatisation", role: "n8n · workflow" },
        ],
        synth: "Brief exécutif prêt",
      },
    },
    stack: {
      eyebrow: "La stack",
      title: { pre: "Les outils qui ", grad: "livrent de vrais systèmes." },
      lead: "De la couche IA jusqu’au cloud, au MLOps et au data engineering — la stack que les recruteurs recherchent vraiment.",
      groups: [
        { group: "Langages", items: STACK_GROUPS(["Python", "TypeScript", "SQL", "JavaScript", "Bash"]) },
        { group: "IA · LLMs · Agents", items: STACK_GROUPS(["Groq", "Gemini", "Claude API", "OpenAI API", "LangChain", "RAG", "Multi-Agent", "Hugging Face"]) },
        { group: "ML · Data Science", items: STACK_GROUPS(["PyTorch", "TensorFlow", "scikit-learn", "Pandas", "NumPy", "XGBoost", "LightGBM", "SHAP"]) },
        { group: "MLOps · Pipelines", items: STACK_GROUPS(["MLflow", "Airflow", "Docker", "Kubernetes", "CI/CD"]) },
        { group: "Cloud · DevOps", items: STACK_GROUPS(["GCP", "AWS", "GitHub Actions", "Vercel", "Hugging Face Spaces"]) },
        { group: "Data · Vecteurs", items: STACK_GROUPS(["PostgreSQL", "Spark", "Kafka", "Supabase", "pgvector", "MongoDB", "InfluxDB"]) },
        { group: "Backend · Frontend", items: STACK_GROUPS(["FastAPI", "Node.js", "Next.js", "React", "Tailwind"]) },
        { group: "Design · UI/UX", items: STACK_GROUPS(["Figma", "UI / UX", "Design Systems", "Framer", "Maquettage", "Accessibilité", "Responsive"]) },
      ],
    },
    moreWork: {
      eyebrow: "Plus de projets",
      title: { pre: "Au-delà des projets phares — ", grad: "data, ML, BI." },
      lead: "Des projets qui complètent le tableau : prévision de séries temporelles, modélisation du risque et business intelligence.",
    },
    more: [
      {
        id: "urbansense",
        name: "UrbanSense — jumeau numérique du trafic",
        kicker: "Streaming · Prévision · IA évaluée",
        blurb: {
          technical:
            "Projet de fin d’année en équipe (4 ingénieurs) sur le vrai réseau routier de Casablanca (OSM), avec la dynamique de trafic METR-LA rejouée et signalée, et l’ingestion TomTom en direct comme seconde source : Kafka + Spark Structured Streaming vers InfluxDB/MongoDB, prévision GRU seq2seq avec incertitude conforme (88,5 % de couverture pour 90 % visés), détecteur d’injection de fausses données avec sa limite publiée, et assistant bilingue évalué sur un golden set de 34 questions qui a rejeté deux LLM inventant des chiffres. L’équipe l’a livré avec une console Next.js + deck.gl par-dessus.",
          business:
            "Une plateforme de trafic temps réel, construite à quatre sur le réseau routier de Casablanca : prévisions à 15 minutes avec une marge de confiance honnête (trafic rejoué à partir d’un jeu de données public), détection de capteurs falsifiés, et un assistant qui répond en français ou en anglais sans inventer de chiffres. Soutenu en septembre 2026, avis du jury : « excellent work ».",
        },
        metric: "p95 870 ms · MAE 3,07 · couverture 88,5 %",
        tech: ["Kafka", "Spark", "PyTorch", "Next.js", "deck.gl"],
        liveUrl: "https://urbansense-console.vercel.app",
        codeUrl: "https://github.com/skayy47/urbansense-showcase",
      },
      {
        id: "walmart",
        name: "Prévision des ventes Walmart",
        kicker: "BI séries temporelles + ML",
        blurb:
{
          technical:
            "Prévision hebdomadaire des ventes sur 45 magasins — Prophet, XGBoost et SARIMAX, optimisés avec Optuna (CV TimeSeriesSplit), un tableau de bord Power BI et une app Streamlit de 5 pages.",
          business:
            "Prédit les ventes de la semaine à venir pour 45 magasins, magasin par magasin, à environ 2 % près du réel — avec un tableau de bord lisible par un responsable sans aide.",
        },
        metric: "2,17 % MAPE · Prophet",
        tech: ["Prophet", "XGBoost", "Optuna", "Power BI", "Streamlit"],
        liveUrl: "https://walmart-sales-forecasting-skay.streamlit.app",
        codeUrl: "https://github.com/skayy47/walmart-sales-forecasting",
      },
      {
        id: "credit",
        name: "Prédiction du risque de crédit",
        kicker: "ML de production · PD calibrée",
        blurb:
{
          technical:
            "Scoring du risque de défaut sur 307K demandes — LightGBM sur 153 variables (31 issues des tables bureau / historique de crédit), explicabilité SHAP, probabilités calibrées par isotonie, métriques Gini/KS et simulateur de seuil interactif. Pipeline CLI config-driven avec 19 tests pytest. Pas un notebook : un moteur de scoring validé et calibré.",
          business:
            "Évalue le risque de défaut d’un demandeur de crédit sur 307 000 dossiers réels — et explique quels facteurs ont pesé sur chaque score, de quoi justifier une décision auprès d’un régulateur ou d’un client.",
        },
        metric: "0,775 AUC · Gini 0,550 · Brier calibré 0,067",
        tech: ["LightGBM", "SHAP", "Optuna", "scikit-learn", "Streamlit"],
        liveUrl: "https://credit-risk-prediction-skay.streamlit.app",
        codeUrl: "https://github.com/skayy47/credit-risk-prediction",
      },
    ],
    stats: [
      { value: "3", label: "systèmes en production" },
      { value: "84/84", label: "tests MAESTRO au vert" },
      { value: "147", label: "tests nexus au vert" },
      { value: "EN · FR", label: "bilingue par défaut" },
    ],
    contact: {
      eyebrow: "Contact",
      title: { pre: "Construisons quelque chose\n", grad: "qui livre vraiment." },
      lead: "Je recherche un stage de fin d’études (PFE) de 4 à 6 mois à partir de début février 2027, puis des postes d’ingénierie IA / ML. Basé à Casablanca, mobile partout au Maroc et à l’international.",
      cta: "Me contacter",
      cv: "Télécharger le CV",
    },
    intro: {
      availability: "Disponible · PFE de 4 à 6 mois · dès février 2027",
      school: "Élève-ingénieur Big Data & IA · ISGA Casablanca",
      cv: "Télécharger le CV",
      proofs: [
        { value: 6, label: "applications IA & data en ligne" },
        { value: 231, label: "tests automatisés" },
        { value: 3, label: "mois de stage IA & Cloud" },
      ],
    },
    glance: {
      eyebrow: "En bref",
      title: { pre: "Sept projets, ", grad: "un vrai chiffre chacun." },
      lead: "Chaque chiffre est mesuré et identique à mon CV. Touchez un projet pour l’étude de cas complète.",
      badges: { live: "En ligne", pfa: "PFA", school: "Projet ISGA" },
      filterLabel: "Filtrer les projets",
      filters: { all: "Tout", ai: "IA & agents", ml: "Data & ML", bi: "BI" },
      tiles: [
        { id: "nexus", cat: "ai", name: "nexus", outcome: "Assistant IA qui répond à partir des documents d’une entreprise, en citant ses sources.", metric: "0,90", metricLabel: "rappel de contexte · 147 tests", badge: "live", href: "/work/nexus" },
        { id: "maestro", cat: "ai", name: "MAESTRO", outcome: "Plateforme multi-agents : une demande en entrée, un travail fini en sortie.", metric: "84/84", metricLabel: "tests au vert", badge: "live", href: "/work/maestro" },
        { id: "aura", cat: "ai", name: "AURA", outcome: "Poser des questions en français ou en anglais sur n’importe quel fichier de données.", metric: "55/55", metricLabel: "contrôles de bout en bout", badge: "live", href: "/work/aura" },
        { id: "credit", cat: "ml", name: "Risque de crédit", outcome: "Score de défaut calibré et expliqué sur 307 000 dossiers.", metric: "0,775", metricLabel: "AUC · Brier 0,067", badge: "live", href: "/work/credit" },
        { id: "walmart", cat: "ml", name: "Ventes Walmart", outcome: "Prévision hebdomadaire de 45 magasins + rapport Power BI de 4 pages.", metric: "2,17 %", metricLabel: "d’erreur (MAPE)", badge: "live", href: "/work/walmart" },
        { id: "urbansense", cat: "ml", name: "UrbanSense", outcome: "Jumeau numérique du trafic : streaming temps réel + prévision à 15 min.", metric: "< 0,87 s", metricLabel: "pour 95 % des messages", badge: "pfa", href: "/work/urbansense" },
        { id: "bi", cat: "bi", name: "La loterie de la pluie", outcome: "Chaîne BI complète : SSIS → modèle en étoile SQL Server → Tableau, 19 pays.", metric: "4,2 M", metricLabel: "lignes · 18/18 contrôles qualité", badge: "school", href: "#dashboards", wide: true },
      ],
    },
    dashboards: {
      eyebrow: "Business intelligence · Tableau",
      title: { pre: "La loterie de la pluie : ", grad: "cinq tableaux de bord, une question." },
      lead: "La pluie décide-t-elle de la récolte ? Une chaîne BI complète sur 19 pays méditerranéens : SSIS charge les données FAO, Banque mondiale et ministère dans un modèle en étoile SQL Server, et cinq tableaux de bord Tableau racontent l’histoire. Projet d’équipe à l’ISGA.",
      badge: "Projet d’équipe · ISGA",
      pipeline: ["SSIS · 8 packages", "SQL Server · modèle en étoile", "Tableau · 5 tableaux de bord + story"],
      facts: [
        { value: "4,2 M", label: "lignes dans l’entrepôt" },
        { value: "18/18", label: "contrôles qualité au vert" },
        { value: "19", label: "pays comparés" },
      ],
      open: "Voir en grand",
      repo: "Voir le code sur GitHub",
      auto: "Défile tout seul. Touchez un onglet pour reprendre la main.",
      items: [
        { id: "d1", tab: "Le choc", title: "Une récolte qui s’effondre en une saison", caption: "Blé du Maroc par campagne ; années sèches en ocre.", metric: "−66 %", metricLabel: "blé du Maroc, 8,07 Mt → 2,73 Mt en un an" },
        { id: "d2", tab: "La carte", title: "Maroc : 2e récolte la plus instable sur 19", caption: "Volatilité du blé sur la carte des 19 pays, classement en direct.", metric: "68,3", metricLabel: "volatilité du Maroc, contre 7,9 pour l’Égypte" },
        { id: "d3", tab: "Le pourquoi", title: "Plus la pluie varie, plus la récolte est une loterie", caption: "Variabilité de la pluie × volatilité du blé ; taille = terres irriguées.", metric: "r = 0,66", metricLabel: "variabilité de la pluie vs volatilité du blé, 19 pays" },
        { id: "d4", tab: "Explorer", title: "Choisir une culture, choisir un pays", caption: "Production et prix en double axe, puis les rendements des 19 pays.", metric: "2 731 123 t", metricLabel: "blé du Maroc en 2016, lu en direct dans l’entrepôt" },
        { id: "d5", tab: "Qualité", title: "Des chiffres qu’on peut vérifier", caption: "FAO ↔ ministère de l’Agriculture, codes qualité FAO, dernière exécution SSIS.", metric: "120", metricLabel: "rapprochements · 108 identiques · 3 alertes · 8/8 packages OK" },
      ],
    },
    dock: { label: "Contact rapide", cv: "CV", email: "E-mail" },
    footer: { quote: "« Chaque artefact est vérifiable. Chaque système se déploie. »", built: "Conçu avec Next.js · React Three Fiber · GSAP" },
  },
};
