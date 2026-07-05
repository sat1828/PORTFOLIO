export type AccentKey = "accent" | "inkblue";

export interface FeaturedProject {
  id: string;
  order: number;
  name: string;
  tag: string;
  accent: AccentKey;
  tagline: string;
  metrics: string[];
  stack: string[];
  /** github.com/sat1828/<repo> — only set `public: true` once you've verified visibility (Part 21 checklist) */
  repo: string;
  public: boolean;
  /**
   * Live demo URL. Per Part 0 rule #1 and the ClauseGuard instruction in Part 7,
   * this must stay `null` unless you paste a real, tested URL. ClauseGuard is
   * hardcoded null permanently — do not add a URL for it under any circumstance.
   */
  liveUrl: string | null;
  deepDive: string;
  whyItMatters: string;
  svg: "shield" | "claim" | "fraud" | "clause" | "reg" | "sentry" | "support" | "road" | "docrag";
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: "invisible-shield",
    order: 1,
    name: "Invisible Shield",
    tag: "Cybersecurity",
    accent: "inkblue",
    tagline: "Behavioral biometrics bot detection — mouse velocity, keystroke rhythm, IEEE-published.",
    metrics: [
      "IEEE CCPIS 2025 published",
      "Velocity + jerk signal analysis",
      "100% offline, zero cloud APIs",
    ],
    stack: ["Python", "scikit-learn", "Feature Engineering", "FastAPI"],
    repo: "invisible-shield",
    public: true,
    liveUrl: null,
    deepDive:
      "Invisible Shield fingerprints how a human actually moves a mouse and types — not what they click, but the physics of getting there. It extracts velocity, acceleration and jerk from cursor trajectories alongside inter-key timing distributions, then scores the session against a behavioral baseline. The full pipeline runs locally with no telemetry leaving the machine, which was a hard requirement for the research use case.",
    whyItMatters:
      "Most bot detection leans on IP reputation or CAPTCHAs that punish real users. This flips the signal to something a script can't easily fake: the small, involuntary noise in human motor control.",
    svg: "shield",
  },
  {
    id: "claimpilot",
    order: 2,
    name: "ClaimPilot",
    tag: "InsurTech",
    accent: "accent",
    tagline: "6-agent LangGraph state machine — document to settlement PDF in 2.4 seconds.",
    metrics: [
      "2.4s avg per claim",
      "6 specialized agents, conditional edges",
      "Human escalation on ambiguous cases",
    ],
    stack: ["LangGraph", "Python", "FastAPI", "PostgreSQL"],
    repo: "claimpilot",
    public: true,
    liveUrl: null,
    deepDive:
      "ClaimPilot routes an incoming insurance claim through six specialized LangGraph agents — intake, document parsing, policy matching, fraud screening, settlement calculation and PDF generation — connected by conditional edges rather than a fixed pipeline. Ambiguous claims short-circuit to a human reviewer instead of forcing a low-confidence automated decision.",
    whyItMatters:
      "Claims processing is a place where a wrong automated decision has real financial consequences, so the escalation path isn't an afterthought — it's load-bearing.",
    svg: "claim",
  },
  {
    id: "fraudstream",
    order: 3,
    name: "FraudStream",
    tag: "MLOps",
    accent: "accent",
    tagline: "UPI fraud detection — XGBoost, SHAP explainability, automatic drift-triggered retraining.",
    metrics: [
      "<80ms scoring latency",
      "15 Docker services",
      "Auto-retrain on 10% drift",
    ],
    stack: ["XGBoost", "SHAP", "Docker Compose", "Redis", "Evidently"],
    repo: "fraudstream",
    public: true,
    liveUrl: null,
    deepDive:
      "FraudStream scores UPI transactions in real time with XGBoost and attaches a SHAP explanation to every flagged transaction so a reviewer can see exactly which features drove the score. A monitoring layer built on Evidently watches for feature drift and automatically triggers a retraining job once drift crosses a 10% threshold, closing the loop between production behavior and model freshness.",
    whyItMatters:
      "A fraud model that silently degrades is worse than no model — the drift-triggered retrain exists because that failure mode is the one that actually costs money.",
    svg: "fraud",
  },
  {
    id: "clauseguard",
    order: 4,
    name: "ClauseGuard",
    tag: "LegalTech",
    accent: "inkblue",
    tagline: "7-stage contract intelligence pipeline — clause risk scoring, RAG Q&A, zero hallucination tolerance.",
    metrics: [
      "30 clause types extracted",
      "Temp=0 + hardcoded refusal phrase",
      "Per-contract Pinecone namespaces",
    ],
    stack: ["LangChain", "Pinecone", "OpenAI", "FastAPI", "React"],
    repo: "clauseguard",
    public: true,
    liveUrl: null,
    deepDive:
      "ClauseGuard runs contracts through a 7-stage pipeline that extracts and classifies 30 clause types, scores each for risk, and answers grounded questions via RAG scoped to a per-contract Pinecone namespace so answers never leak across documents. The QA chain runs at temperature 0 with a hardcoded refusal phrase for anything not directly supported by retrieved text — no confident-sounding guesses on legal language.",
    whyItMatters:
      "Contract review is a domain where a plausible-sounding wrong answer is worse than no answer, so the system is deliberately tuned to refuse rather than hallucinate.",
    svg: "clause",
  },
  {
    id: "regwatch",
    order: 5,
    name: "RegWatch",
    tag: "RegTech",
    accent: "accent",
    tagline: "Autonomous regulatory monitoring — scrapes, classifies, alerts. Human sign-off before any action.",
    metrics: [
      "4+ regulator sources scraped",
      "Risk-tiered Slack/email alerts",
      "Human-in-the-loop by design",
    ],
    stack: ["Python", "BeautifulSoup", "Celery", "PostgreSQL"],
    repo: "regwatch",
    public: true,
    liveUrl: null,
    deepDive:
      "RegWatch continuously scrapes multiple regulator sources, classifies new filings by risk tier, and routes alerts to Slack or email — but every action beyond notification requires explicit human sign-off. The classification model is intentionally conservative about auto-closing anything.",
    whyItMatters:
      "Regulatory compliance is a domain where full autonomy is the wrong design goal; the point is to compress the time-to-notice, not to remove the human from the decision.",
    svg: "reg",
  },
  {
    id: "sentrylens",
    order: 6,
    name: "SentryLens",
    tag: "Computer Vision",
    accent: "inkblue",
    tagline: "Real-time PPE violation detection over RTSP — YOLOv8, SMS alert within 15 seconds.",
    metrics: [
      "~10fps effective inference",
      "3–15s alert latency",
      "Zone-polygon violation mapping",
    ],
    stack: ["YOLOv8", "OpenCV", "Python", "Twilio"],
    repo: "sentrylens",
    public: true,
    liveUrl: null,
    deepDive:
      "SentryLens ingests an RTSP camera feed, runs YOLOv8 inference to detect missing PPE, and maps detections against operator-defined zone polygons so an alert only fires when a violation happens inside a monitored area. Confirmed violations trigger an SMS alert within 3–15 seconds of the frame.",
    whyItMatters:
      "Site safety monitoring only works if the alert reaches someone before the moment has passed — the latency budget was the actual design constraint, not raw accuracy.",
    svg: "sentry",
  },
  {
    id: "supportforge",
    order: 7,
    name: "SupportForge",
    tag: "Customer Support AI",
    accent: "accent",
    tagline: "Stateful multi-agent support system — 21 enforced budget invariants, fast-path for 30% of tickets.",
    metrics: [
      "21 budget invariants enforced",
      "30–40% fast-path (no LLM call)",
      "BM25 + vector hybrid retrieval",
    ],
    stack: ["LangGraph", "BM25", "pgvector", "FastAPI"],
    repo: "supportforge",
    public: true,
    liveUrl: null,
    deepDive:
      "SupportForge routes tickets through a triage → supervisor → kb_search → fraud_check → resolver → emailer pipeline, with 21 explicit budget invariants enforced at each hop to keep cost and latency bounded. Roughly a third of tickets resolve on a fast-path that never touches the LLM, using hybrid BM25 + vector retrieval to answer directly from the knowledge base.",
    whyItMatters:
      "Cost control in agentic systems is usually an afterthought bolted on after a bill shock — here the budget invariants are part of the graph itself, not a wrapper around it.",
    svg: "support",
  },
  {
    id: "roadsaathi",
    order: 8,
    name: "RoadSaathi",
    tag: "GovTech / Mobile",
    accent: "inkblue",
    tagline: "Offline-first Android hazard reporting — on-device TFLite inference, PostGIS geofencing.",
    metrics: [
      "87% on-device classification accuracy",
      "~200ms inference",
      "3-tier: Android/Spring/React",
    ],
    stack: ["Android", "TFLite", "Spring Boot", "PostGIS", "React"],
    repo: "roadsaathi",
    public: true,
    liveUrl: null,
    deepDive:
      "RoadSaathi lets citizens report road hazards from an offline-first Android app, classifying the hazard type on-device with TFLite so reporting works without connectivity, then syncing to a Spring Boot backend that geofences reports with PostGIS once the device is back online. A React dashboard gives municipal staff a live map of open reports.",
    whyItMatters:
      "Built for the reality that connectivity in the areas that need this most is the least reliable — offline-first wasn't a nice-to-have, it was the whole point.",
    svg: "road",
  },
  {
    id: "docrag",
    order: 9,
    name: "DocRAG",
    tag: "Self-Hosted RAG",
    accent: "accent",
    tagline: "8-node LangGraph RAG for business PDFs — fully local, Ollama + ChromaDB, zero data leaves the machine.",
    metrics: [
      "8-node agentic pipeline",
      "100% self-hosted, no API calls",
      "Page-cited, grounded answers only",
    ],
    stack: ["LangGraph", "Ollama", "ChromaDB", "Llama 3.3"],
    repo: "docrag",
    public: true,
    liveUrl: null,
    deepDive:
      "DocRAG runs an 8-node LangGraph pipeline entirely on local infrastructure — chunking and embedding business PDFs into ChromaDB, then answering questions with a locally-hosted Llama 3.3 via Ollama. Every answer is page-cited back to the source document, and nothing leaves the machine at any stage.",
    whyItMatters:
      "Built for teams that can't send internal documents to a third-party API — the self-hosted constraint shaped every architectural decision, not just the model choice.",
    svg: "docrag",
  },
];
