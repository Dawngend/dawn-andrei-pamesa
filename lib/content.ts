export const profile = {
  name: "Dawn Andrei Pamesa",
  title: "AI/ML Engineer | Data Scientist | Backend Systems Architect",
  description:
    "AI/ML engineer, data scientist, and backend systems architect. Selected work, experience, and resume.",
  location: "Quezon City, PH",
  availability: "Open to remote / international",
  bio: "I work the whole path from raw data to running systems: ML pipelines, GPU-optimized inference, RAG with subject-scoped retrieval, and the async backends that keep them online. Certified DataCamp Data Scientist, reading Computer Science (Data Science). Former machine learning intern at FlyRank AI (Jul to Sep 2026). Since December 2026, AI and Business Innovation Management Trainee at Snowtee (remote), and co-founder of Dzuka Agri.",
  email: "andreipamesa20@gmail.com",
} as const;

export const resumeHref = "/Dawn_Andrei_Pamesa_Resume.pdf";

export type ContactLink = {
  label: string;
  value: string;
  href: string;
};

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: "andreipamesa20@gmail.com",
    href: "mailto:andreipamesa20@gmail.com",
  },
  { label: "GitHub", value: "Dawngend", href: "https://github.com/Dawngend" },
  {
    label: "LinkedIn",
    value: "dawn-andrei-pamesa",
    href: "https://www.linkedin.com/in/dawn-andrei-pamesa",
  },
];

export type TopStat = {
  value: number;
  suffix: string;
  prefix?: string;
  caption: string;
};

export const topStats: TopStat[] = [
  { value: 50, suffix: "/166", caption: "Agent runs merged by Andy Router; the rest stopped for a human or failed" },
  { value: 30, suffix: "k", caption: "Pages from 32 clients ranked by likely traffic loss, FlyRank capstone" },
  { value: 120, suffix: "", caption: "Walk-forward windows; no Andy Trader strategy beat the base rate" },
  { value: 10, suffix: "k+", caption: "Job postings kept in the job-market dataset" },
];

export type ImpactBar = {
  project: string;
  metric: string;
  value: number;
};

/** FlyRank capstone: precision in the top 1,000, from the table in its README. */
export const impactBars: ImpactBar[] = [
  { project: "Random pages", metric: "the base rate", value: 54.2 },
  { project: "Hand rule", metric: "no model", value: 55.8 },
  { project: "Logistic regression", metric: "simple model", value: 71.0 },
  { project: "Random forest", metric: "best model, by a small margin", value: 72.6 },
];

export type Project = {
  id: string;
  name: string;
  context: string;
  href: string | null;
  linkLabel: string | null;
  videoHref?: string;
  problem: string;
  built: string;
  impact: string;
  tags: string[];
  diagram?: "rag-pipeline";
  caseStudy?: string;
};

const dzukaRepo = "https://github.com/asapthugn/dzuka-agri";

export const projects: Project[] = [
  {
    id: "forgeai",
    name: "ForgeAI",
    context: "AMD Developer Cloud Hackathon",
    href: "https://github.com/Dawngend/forgeai",
    linkLabel: "GitHub",
    problem:
      "High VRAM overhead and inference latency bottleneck PyTorch models on enterprise GPU clusters.",
    built:
      "A 7-phase model compression platform (knowledge distillation, pruning, INT8/FP8 quantization) tuned for AMD Instinct MI300X via ROCm, with an Optuna-powered Pareto frontier engine and an async FastAPI/aiosqlite/WebSockets backend for live benchmarking.",
    impact:
      "A team prototype that runs the whole path from a PyTorch model to a benchmarked, compressed one. No speed or memory results are published yet.",
    tags: ["PyTorch", "ROCm", "Optuna", "FastAPI", "WebSockets"],
  },
  {
    id: "andyshub",
    name: "Andy's Hub",
    context: "Personal Production System",
    href: "https://andyhub.org",
    linkLabel: "andyhub.org",
    problem:
      "Large document collections cause retrieval latency and cross-subject context contamination in RAG systems.",
    built:
      "A stateful AI study reviewer with automated subject classification and subject-scoped vector isolation in ChromaDB, plus a hybrid text/OCR ingestion layer on GCP VMs behind Cloudflare Tunnels.",
    impact: "Live at andyhub.org with more than 30 decks, in four containers on one small Google Cloud server.",
    tags: ["ChromaDB", "RAG", "GCP", "Cloudflare Tunnels"],
    diagram: "rag-pipeline",
    caseStudy: "/work/andyhub",
  },
  {
    id: "job-pipeline",
    name: "Job Market Pipeline",
    context: "Personal Data Infrastructure",
    href: null,
    linkLabel: null,
    problem:
      "Job boards expose only a live snapshot, so the labour-market signal underneath disappears the moment a listing expires. Keyword search cannot separate a real skills match from an incidental tool mention either.",
    built:
      "A fault-tolerant ingestion pipeline over five public job APIs and RSS feeds, with SHA-256 content-hash deduplication, per-source failure isolation, and an append-only observation store that keeps every posting ever seen. Ranking pairs a curated skills vocabulary with sentence-transformer embeddings, so each score names the skills matched and missing.",
    impact:
      "Turns a disposable feed into a longitudinal market dataset, with explainable skill-gap reporting instead of an opaque relevance score. Runs unattended daily; 160 automated tests.",
    tags: ["Python", "SQLite", "ETL", "Sentence-Transformers", "Task Scheduler"],
    caseStudy: "/work/job-market-pipeline",
  },
  {
    id: "andy-trader",
    name: "Andy Trader",
    context: "Calibrated Forecast Harness",
    href: "https://github.com/Dawngend/andy-trader",
    linkLabel: "GitHub",
    problem:
      "Short-horizon crypto predictions are easy to mistake for real model skill without a fair test.",
    built:
      "A paper-trading harness that logs every prediction before its outcome is known, settles it blind, and evaluates it walk-forward. A promotion gate rejected its first model, live-performance demotion pulled a promoted PyTorch model back out, and a skill gate blocks predictors that have not beaten the base rate from using paper capital. It runs unattended on scheduled tasks with a stdlib-only runtime.",
    impact:
      "Six strategies produced about 2,800 settled out-of-sample predictions across eight instruments. None beat the base rate, so the harness found no skill and now refuses to trade.",
    tags: ["Python", "PyTorch", "SQLite", "Backtesting", "Calibration"],
  },
  {
    id: "andy-run",
    name: "Andy Router and andy run",
    context: "Agent Orchestration Tooling",
    href: "https://github.com/Dawngend/andy-router",
    linkLabel: "GitHub",
    videoHref: "https://github.com/Dawngend/andy-router/blob/main/docs/walkthrough.mp4",
    problem:
      "Coding agents differ in cost and strength, and unattended agent work needs guardrails.",
    built:
      "Python tooling routes each task to an agent and model by complexity and policy, builds on an isolated git branch, runs a review loop between two model families, and runs the project's check command. It merges only small passing work and stops big or risky work for a human. andy sync keeps two machines in sync automatically.",
    impact:
      "Safety at the merge step. In 166 real runs, 50 merged, 99 stopped for a human and 17 failed; the public repo has 220+ offline tests and a published benchmark.",
    tags: ["Python", "Git", "LLM Orchestration", "Automation"],
  },
  {
    id: "sophy",
    name: "Sophy",
    context: "ACM TECHSPRINT — Team Runtime Terrors",
    href: "https://github.com/Dawngend/Runtime-Terrors-TECHSPRINT",
    linkLabel: "GitHub",
    problem:
      "Low-connectivity learners hit network drops, and single-model RAG tools hallucinate structurally.",
    built:
      "A stateful RAG study engine with dual-API orchestration (Groq/Llama 3.3 for generation, NVIDIA NIM/Qwen 2.5 for JSON validation), plus a hybrid OCR fallback with disk caching for offline resilience.",
    impact: "A second model checks the format of the generated cards, and cached results keep it usable when the network drops.",
    tags: ["Groq/Llama 3.3", "NVIDIA NIM", "ChromaDB", "OCR"],
  },
  {
    id: "bangon",
    name: "BANGON",
    context: "eGovPH Hackathon 2026",
    href: "https://github.com/TadeyRuk/eGov",
    linkLabel: "GitHub",
    problem:
      "Cross-agency government identity databases carry fraud risk and mismatches under legacy query-loop designs.",
    built:
      "A PII-secure integration platform replacing query loops with a tamper-evident blockchain verification layer, national digital-ID checks with device binding, and strict AAA security logging under CADENA Act compliance.",
    impact: "A working team prototype for the eGovPH superapp, built during the hackathon.",
    tags: ["Blockchain", "AAA logging", "PII security"],
  },
  {
    id: "dzuka",
    name: "Dzuka Agri",
    context: "lablab.ai Band of Agents — Co-Founder",
    href: dzukaRepo,
    linkLabel: "GitHub",
    problem:
      "Smallholder farmers across Africa lack real-time data to prevent crop failure.",
    built:
      "Backend REST APIs and real-time geospatial data ingestion for a multi-agent agricultural diagnostic platform, as co-founder and lead backend engineer.",
    impact:
      "Live climate/crop diagnostics; nominated for the We The Peoples Africa Awards.",
    tags: ["Geospatial pipelines", "Multi-agent systems", "REST APIs"],
  },
];

/** Ingestion → retrieval path rendered inside the Andy's Hub card. */
export const pipelineStages = [
  { key: "upload", label: "Upload", detail: "PDF / slide deck" },
  { key: "extract", label: "Extract", detail: "text + OCR" },
  { key: "chroma", label: "Chroma", detail: "subject-scoped" },
  { key: "retrieve", label: "Retrieve", detail: "vector search" },
  { key: "generate", label: "Generate", detail: "reviewer output" },
  { key: "study", label: "Study session", detail: "" },
] as const;

export type Role = {
  period: string;
  title: string;
  org: string;
  blurb: string;
  links?: { label: string; href: string }[];
};

export const experience: Role[] = [
  {
    period: "Dec 2026 — Present",
    title: "AI and Business Innovation Management Trainee",
    org: "Snowtee",
    blurb:
      "Builds products with AI tools, from market research and scoping to prototypes and tests. Sets goals and success measures, delegates research, drafting and data extraction to AI tools, and reviews the output while people approve key decisions. Validates niche market opportunities in Southeast Asia by writing down the hypothesis, prediction and stop conditions before each small, low-cost test, and adds automation only after value is shown.",
  },
  {
    period: "Jul 2026 — Sep 2026",
    title: "Machine Learning Intern",
    org: "FlyRank AI",
    blurb:
      "Ranked 30,000 pages from 32 clients by how likely they are to be losing search traffic. Compared a hand rule, logistic regression and a random forest on client-grouped 5-fold splits. A leakage audit found 2 shipped columns that reconstruct the label exactly. The random forest reached precision@1000 of 0.726 against a 0.542 base rate and beat the hand rule (0.558) on all 5 held-out client folds. Without the features from the same 90 days as the label it falls to 0.604, so it finds pages already in decline and is not proof of a forecast.",
    links: [
      { label: "Capstone repo", href: "https://github.com/Dawngend/FlyRank-Machine-Learning-Internship" },
      { label: "Capstone paper", href: "https://dawngend.github.io/FlyRank-Machine-Learning-Internship/" },
    ],
  },
  {
    period: "Oct 2026 — Nov 2026",
    title: "Paid Beta Tester, AI Coding Agents",
    org: "Bottomless (Agent Duel)",
    blurb:
      "Ran competing coding agents side by side on real builds, voted on the better result and wrote feedback, on a remote contract. The winning code became 6 open-source projects owned by Dawn in one public repo. Each project was tested before acceptance, with 658 passing automated tests across four of them.",
    links: [{ label: "Open-source projects", href: "https://github.com/Dawngend/dawn-projects" }],
  },
  {
    period: "2026 — present",
    title: "Co-Founder & Lead Backend Engineer",
    org: "Dzuka Agri",
    blurb:
      "Backend architecture, REST API design, and geospatial telemetry ingestion for a multi-agent agricultural diagnostics platform serving smallholder farmers.",
    links: [{ label: "Dzuka Agri on GitHub", href: dzukaRepo }],
  },
  {
    period: "Aug 2025 — present",
    title: "Junior Officer",
    org: "FEU Tech ACM Student Chapter",
    blurb:
      "Manage chapter technical infrastructure; organize developer workshops and hackathon bootcamps.",
  },
];

export type StackGroup = {
  label: string;
  items: string[];
};

export const stack: StackGroup[] = [
  {
    label: "Languages",
    items: ["Python", "SQL", "PL/SQL", "C++", "Assembly", "Java", "PHP", "HTML/CSS", "JSON"],
  },
  {
    label: "Data & analytics",
    items: [
      "SQL / PL-SQL",
      "ETL / ELT pipelines",
      "Data cleaning & transformation",
      "Exploratory analysis",
      "scikit-learn",
      "Embedding & similarity scoring",
      "Executive BI dashboards",
      "PostgreSQL / SQLite",
    ],
  },
  {
    label: "AI / ML",
    items: [
      "PyTorch",
      "ROCm workloads",
      "Quantization & pruning (INT8/FP8/INT4)",
      "Knowledge distillation",
      "RAG",
      "ChromaDB",
      "Multi-agent LLM orchestration (Groq/Llama 3, NVIDIA NIM/Qwen)",
      "OCR",
    ],
  },
  {
    label: "Backend & cloud",
    items: [
      "FastAPI",
      "Pydantic",
      "REST / WebSockets",
      "Supabase (PostgreSQL)",
      "SQLite / aiosqlite",
      "GCP VMs",
      "Cloudflare Tunnels",
      "Docker",
      "CI/CD",
    ],
  },
  {
    label: "Frontend",
    items: ["Next.js", "Tailwind CSS", "Streamlit"],
  },
];

export const education = {
  degree: "BS Computer Science — Data Science",
  school: "FEU Institute of Technology, Manila",
  expected: "Expected Jul 2028",
  note: "100% SM Foundation Scholar",
} as const;

export type Certification = {
  name: string;
  issuer: string;
  when: string;
  href?: string;
};

export const certifications: Certification[] = [
  {
    name: "Data Scientist",
    issuer: "DataCamp",
    when: "Aug 2026",
    href: "https://www.datacamp.com/certificate/DS0027661726575",
  },
  {
    name: "AWS Certified AI Practitioner",
    issuer: "AWS (via Udacity)",
    when: "May 2026",
    href: "https://www.udacity.com/certificate/e/1cab139c-3263-11f1-bfe9-77859ce8afc1",
  },
  {
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    when: "Jul 2026",
    href: "https://www.credly.com/badges/4f07580a-87d9-4846-a15d-fe5a8b4f756e",
  },
  {
    name: "Cisco DevNet Associate Course",
    issuer: "Cisco Networking Academy",
    when: "Dec 2026",
    href: "https://www.credly.com/badges/94c6e38c-5df4-458e-9d04-21108508c66c",
  },
  {
    name: "IT Specialist — Python",
    issuer: "Certiport",
    when: "Valid to Jul 2031",
  },
];

export const sections = [
  { id: "work", label: "Work" },
  { id: "impact", label: "Impact" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export const footerCta =
  "Building something that needs real infrastructure, not just a demo?";

/** Figures quoted on the case-study page come from the CSV export of the
 *  append-only store: 10,205 rows first seen Aug 15 – Nov 4 2026. */
export const jobMarketCaseStudy = {
  index: "03",
  title: "Job Market Pipeline",
  context: "Personal Data Infrastructure",
  summary:
    "Job boards publish a live snapshot and nothing else: when a listing expires, its signal goes with it. This pipeline runs unattended daily and keeps every posting it has ever seen. These are the numbers the store actually holds.",
  dataset: [
    { value: "10,205", caption: "rows first seen, Aug 15 — Nov 4 2026" },
    { value: "6", caption: "source labels in the CSV export" },
    { value: "5", caption: "sources the current fetcher covers" },
    { value: "283", caption: "rows passing the eligibility filter" },
  ],
  methodLead:
    "A scheduled run fetches each source independently, so a failing feed costs one source instead of the whole run. Postings are hashed, deduplicated, and appended: nothing is updated in place and nothing is deleted.",
  method: [
    {
      label: "Fetch",
      detail: "Five public job APIs and RSS feeds in the current source configuration",
    },
    {
      label: "Isolate",
      detail: "Per-source failure isolation: a dead feed skips, the run continues",
    },
    { label: "Hash", detail: "SHA-256 content hash per posting" },
    {
      label: "Append",
      detail: "Append-only SQLite store keeps every posting ever seen",
    },
    {
      label: "Report",
      detail:
        "Skills vocabulary plus sentence-transformer embeddings name the skills matched and missing",
    },
  ],
  findingsLead:
    "Three things the accumulated store makes visible that a live snapshot cannot.",
  funnel: [
    { label: "Rows first seen", rows: 10205, pct: 100 },
    { label: "Rows carrying salary data", rows: 1073, pct: 10.5 },
    { label: "Rows passing the eligibility filter", rows: 283, pct: 2.8 },
  ],
  findings: [
    {
      stat: "57.3%",
      title: "One feed is most of the market",
      body: "RemoteOK contributes 5,846 of the 10,205 rows first seen (57.3%). The longitudinal dataset inherits that concentration: what RemoteOK lists heavily shapes what the market looks like in the store.",
    },
    {
      stat: "2.8%",
      title: "The usable market is tiny",
      body: "Only 283 rows (2.8%) pass the eligibility filter. Ten thousand postings read as abundance on a live board; the subset that matches the target criteria is a few hundred.",
    },
    {
      stat: "10.5%",
      title: "Pay is usually unstated",
      body: "1,073 rows (10.5%) carry any salary information. Nine in ten postings cannot be compared on pay at all, so salary-bearing rows are tracked as their own slice of the funnel.",
    },
  ],
  openQuestion:
    "The CSV export carries six source labels, but the current fetcher configuration covers five sources. The extra label, JobSpy, accounts for 388 rows. How those rows entered the store is not established here: the export records what was observed, and the provenance of that sixth label stays an open question rather than a claimed answer.",
} as const;
