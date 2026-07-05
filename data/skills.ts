import type { AccentKey } from "./projects";

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  accent: AccentKey;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  { id: "languages", name: "Languages", icon: "{ }", accent: "accent", skills: ["Python", "Java", "SQL", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { id: "ai-ml", name: "AI / ML", icon: "◆", accent: "inkblue", skills: ["PyTorch", "XGBoost", "scikit-learn", "CNN-LSTM", "SHAP", "Feature Engineering", "TensorFlow"] },
  { id: "agents-rag", name: "Agents & RAG", icon: "◈", accent: "accent", skills: ["LangGraph", "pgvector", "IBM Docling", "sentence-transformers", "BM25", "Cross-encoder"] },
  { id: "mlops-devops", name: "MLOps / DevOps", icon: "⬡", accent: "inkblue", skills: ["MLflow", "Feast", "Evidently", "Docker", "Docker Compose", "GitHub Actions", "Celery", "Prometheus", "Grafana"] },
  { id: "backend-web", name: "Backend / Web", icon: "◎", accent: "accent", skills: ["FastAPI", "Next.js", "Spring Boot", "React", "Streamlit", "WebSockets", "JWT/RBAC", "Flask"] },
  { id: "data-cloud", name: "Data & Cloud", icon: "◷", accent: "inkblue", skills: ["PostgreSQL", "Redis", "MySQL", "Redpanda", "AWS Lambda", "AWS EC2", "AWS S3", "Tableau"] },
];

/**
 * Maps each skill to the real, public project ids that used it, for the skill modal.
 * TODO(VERIFY): cross-check against your actual public repos before launch (Part 21).
 */
export const skillProjectMap: Record<string, string[]> = {
  Python: ["invisible-shield", "fraudstream", "regwatch", "docrag"],
  LangGraph: ["claimpilot", "supportforge", "docrag"],
  FastAPI: ["claimpilot", "invisible-shield", "supportforge"],
  XGBoost: ["fraudstream"],
  SHAP: ["fraudstream"],
  pgvector: ["talentcircuit", "grantscout", "supportforge"],
  "Docker Compose": ["fraudstream"],
  TensorFlow: ["lingo-bot", "satellite-image"],
  "React": ["clauseguard", "leaselens", "roadsaathi"],
  "Spring Boot": ["roadsaathi"],
  PostgreSQL: ["claimpilot", "regwatch", "rideshare"],
};
