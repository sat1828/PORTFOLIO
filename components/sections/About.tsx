"use client";

import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

const FACTS = [
  { label: "Location", value: "Bhubaneswar, Odisha" },
  { label: "Education", value: "B.Tech CSE, 2026" },
  { label: "Focus", value: "AI/ML · CV · MLOps" },
  { label: "Status", value: "Open to roles" },
];

export default function About() {
  return (
    <section className="px-6 py-section md:px-11" style={{ maxWidth: 1240, margin: "0 auto" }}>
      <div className="grid items-center gap-[72px] lg:grid-cols-2">
        <Reveal>
          <div
            className="relative min-h-[420px] w-full overflow-hidden rounded-xl"
            style={{
              background: "linear-gradient(135deg, var(--accent-tint) 0%, var(--ink-blue-tint) 100%)",
              border: "1px solid var(--border)",
              boxShadow: "var(--elevate-2)",
            }}
          >
            <div className="glass font-mono absolute right-5 top-5 rounded-pill px-3 py-1.5 text-[10px] font-bold" style={{ color: "var(--accent)" }}>
              {siteConfig.ieeeMember}
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-[440px] w-[440px] items-center justify-center">
                <div
                  className="absolute h-[240px] w-[240px] rounded-full border border-dashed"
                  style={{ borderColor: "var(--accent)", opacity: 0.3, animation: "spin 22s linear infinite" }}
                />
                <div
                  className="absolute h-[320px] w-[320px] rounded-full border"
                  style={{ borderColor: "var(--ink-blue)", opacity: 0.2, animation: "spin 18s linear infinite reverse" }}
                />
                {[0, 90, 180, 270].map((deg, i) => (
                  <div
                    key={deg}
                    className="absolute h-[9px] w-[9px] rounded-full"
                    style={{
                      background: i % 2 === 0 ? "var(--accent)" : "var(--ink-blue)",
                      transform: `rotate(${deg}deg) translate(120px) rotate(-${deg}deg)`,
                    }}
                  />
                ))}
                <div
                  className="font-display flex h-[110px] w-[110px] items-center justify-center rounded-full text-[40px] italic"
                  style={{ background: "var(--surface)", color: "var(--accent)", boxShadow: "var(--elevate-accent)" }}
                >
                  SP
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal index={1}>
          <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
            About
          </p>
          <h2 className="font-display mt-2 text-[clamp(30px,3.8vw,52px)] leading-[1.1] tracking-[-0.01em]">
            The person behind <em className="italic" style={{ color: "var(--accent)" }}>the systems.</em>
          </h2>

          <div className="mt-5 space-y-4 text-[15px] leading-[1.75]" style={{ color: "var(--muted)" }}>
            <p>
              <b style={{ color: "var(--ink)", fontWeight: 600 }}>
                Final-year B.Tech CSE, Centurion University, Bhubaneswar (2022–2026), SGPA 9.75/10.
              </b>{" "}
              Focused on systems that hold up outside a notebook.
            </p>
            <p>
              Builds{" "}
              <b style={{ color: "var(--ink)", fontWeight: 600 }}>
                production-grade agentic RAG pipelines, MLOps loops, multi-agent LLM apps, edge-deployed CV systems.
              </b>{" "}
              Published at IEEE CCPIS 2025.
            </p>
            <p>
              Cares about{" "}
              <b style={{ color: "var(--ink)", fontWeight: 600 }}>
                systems that survive contact with the real world
              </b>{" "}
              — clean code, reproducible pipelines, honest metrics.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="card-lift rounded-md p-4"
                style={{ background: "var(--surface-2)" }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--subtle)" }}>
                  {fact.label}
                </p>
                <p className="mt-1 text-sm font-semibold">{fact.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-pill px-6 py-3 text-sm font-bold text-white"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-pill border-[1.5px] px-6 py-3 text-sm font-bold"
              style={{ borderColor: "var(--border)" }}
            >
              GitHub ↗
            </a>
          </div>
        </Reveal>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
