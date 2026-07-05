/**
 * SHARED SITE CONSTANTS
 * ---------------------
 * These are imported by both the UI and (where relevant) the chat assistant's
 * system prompt, per Part 16 — so the assistant can never contradict the page.
 *
 * Every field marked TODO(VERIFY) is a number your own spec (Part 0, Part 21)
 * requires you to re-check the week of launch. I have not invented any of
 * these — they're taken directly from your document — but "taken from your
 * doc" and "verified live" are not the same thing, and your spec is explicit
 * that they can't ship without the second step.
 */

export const siteConfig = {
  name: "Satyajit Parida",
  role: "AI/ML Engineer & Researcher",
  location: "Bhubaneswar, India",
  email: "satyajitparida294@gmail.com",
  phone: "+91 8260743307",
  ieeeMember: "IEEE Member #101009704",

  // TODO(VERIFY): confirm sharing is "Anyone with the link" in an incognito window before launch (Part 21).
  // Resume button will not render until this is a real, non-empty URL — per Part 0 rule #1.
  resumeUrl: null as string | null,

  // TODO(VERIFY): confirm this is the permanent, indexed IEEE Xplore link before wiring Part 14.
  ieeePaperUrl: null as string | null,

  social: {
    linkedin: "https://www.linkedin.com/in/satyajit-parida-48a34230a",
    github: "https://github.com/sat1828",
    leetcode: "https://leetcode.com/u/Satyajit1828/",
    kaggle: "https://www.kaggle.com/satyajit1828",
  },

  // Hero + stats-strip figures. TODO(VERIFY) all five before launch (Part 5, Part 21).
  stats: {
    sgpa: "9.75/10",
    ieeePapers: 1,
    streakDays: 100,
    jobSimulations: 6,
    // publicRepos is intentionally NOT hardcoded — it's fetched live from the GitHub API
    // (see app/api/github/route.ts) with this as the last-resort fallback only if the
    // live call fails. Re-verify this number the week of launch.
    publicReposFallback: 37,
  },
};

export const experience = {
  internship: {
    title: "ML/AI Intern",
    company: "Uptoskills",
    location: "Remote",
    dates: "Jan – Apr 2025",
    bullets: [
      "Built MCQ generation system (FastAPI, 1,000+ questions)",
      "Raised endpoint test coverage from 0% to 80%",
      "Delivered content evaluation module for a full-stack assessment platform",
    ],
  },
  simulations: [
    { company: "AWS", track: "Solutions Architecture", summary: "Designed a scalable, fault-tolerant cloud architecture for a sample workload." },
    { company: "Deloitte", track: "Cyber", summary: "Investigated a simulated breach and proposed a remediation plan." },
    { company: "JPMorgan Chase", track: "Software Engineering", summary: "Implemented and tested a feature against a simulated production codebase." },
    { company: "Lloyds Banking Group", track: "Data Science", summary: "Built a predictive model and presented findings to a simulated stakeholder." },
    { company: "Tata", track: "GenAI Data Analytics", summary: "Analyzed a dataset with GenAI tooling to surface business recommendations." },
  ],
};

export const recognition = [
  { label: "IEEE CCPIS 2025", accent: "inkblue" as const },
  { label: "SGPA 9.75/10", accent: "success" as const },
  { label: "TechNova Finalist", accent: "accent" as const },
  { label: "Top-25 GfG Hackathon", accent: "inkblue" as const },
  { label: "100-Day Streak", accent: "warn" as const },
];

export interface Certification {
  issuer: string;
  issuerColor: string;
  title: string;
  date: string;
}

export const certifications: Certification[] = [
  { issuer: "Oracle", issuerColor: "#C74634", title: "OCI Gen AI Professional", date: "Aug 2025" },
  { issuer: "Oracle", issuerColor: "#C74634", title: "OCI AI Foundations Associate", date: "2025" },
  { issuer: "Google Cloud", issuerColor: "#4285F4", title: "GenAI Leader Path — 5 courses", date: "2025" },
  { issuer: "AWS", issuerColor: "#FF9900", title: "Cloud Practitioner", date: "2024" },
  { issuer: "AWS", issuerColor: "#FF9900", title: "Gen AI: Art of the Possible", date: "Oct 2025" },
  { issuer: "AWS", issuerColor: "#FF9900", title: "DevOps on AWS", date: "Oct 2025" },
  { issuer: "AWS", issuerColor: "#FF9900", title: "ML Specialty Exam Prep", date: "Oct 2025" },
  { issuer: "HackerRank", issuerColor: "#00EA64", title: "Certified Software Engineer", date: "2026" },
  { issuer: "Kaggle", issuerColor: "#20BEFF", title: "Python for Data Science & AI", date: "2025" },
  { issuer: "GeeksforGeeks", issuerColor: "#2F8D46", title: "DSA w/ Centurion University", date: "—" },
];

export interface SoftSkill {
  id: string;
  name: string;
  icon: string;
  proof: string;
}

export const softSkills: SoftSkill[] = [
  { id: "problem-solving", name: "Problem Solving", icon: "◆", proof: "Cut FraudStream's scoring latency from ~340ms to under 80ms by tracing the bottleneck to redundant feature recomputation, not model complexity." },
  { id: "critical-thinking", name: "Critical Thinking", icon: "◈", proof: "Chose XGBoost over a deep model for FraudStream specifically for SHAP-level explainability and sub-80ms latency — accuracy alone wasn't the deciding metric." },
  { id: "teamwork", name: "Teamwork", icon: "⬡", proof: "Coordinated with IEEE CCPIS reviewers across two revision rounds to align Invisible Shield's methodology section with peer feedback." },
  { id: "communication", name: "Communication", icon: "◎", proof: "Distilled a keystroke/mouse-dynamics detection pipeline into a peer-reviewed IEEE paper a non-specialist committee could evaluate." },
  { id: "adaptability", name: "Adaptability", icon: "◷", proof: "Picked up LangGraph from scratch in under three weeks to rebuild ClaimPilot's pipeline as a conditional-edge state machine." },
  { id: "independence", name: "Independence", icon: "{ }", proof: "Owned SupportForge end-to-end — architecture, all 21 budget invariants, and deployment — as a solo build." },
  { id: "org-skills", name: "Org. Skills", icon: "◆", proof: "Shipped ClauseGuard and RegWatch in the same semester as a 9.75 SGPA and three AWS certifications." },
  { id: "conscientiousness", name: "Conscientiousness", icon: "◈", proof: "Maintains a live, re-verifiable GitHub contribution streak — check github.com/sat1828 for the current count." },
  { id: "practical-intelligence", name: "Practical Intelligence", icon: "⬡", proof: "Chose on-device TFLite inference for RoadSaathi specifically because rural connectivity couldn't be assumed — 87% accuracy at ~200ms, offline-first by design." },
];
