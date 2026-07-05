"use client";

import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export default function Writing() {
  return (
    <section className="px-6 py-section md:px-11" style={{ maxWidth: 860, margin: "0 auto" }}>
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
          Writing &amp; Research
        </p>
        <h2 className="font-display mt-2 text-[clamp(30px,3.8vw,52px)] leading-[1.1] tracking-[-0.01em]">
          One paper. Real, peer-reviewed.
        </h2>
      </Reveal>

      <Reveal index={1}>
        <div className="glass mt-8 rounded-lg p-8">
          <span
            className="font-mono inline-block rounded-pill px-3 py-1.5 text-[10px] font-bold"
            style={{ background: "var(--ink-blue-tint)", color: "var(--ink-blue)" }}
          >
            IEEE CCPIS 2025
          </span>
          <h3 className="font-display mt-3 text-xl">
            Invisible-Shield: Behavioral Bot Detection via Keystroke and Mouse Dynamics
          </h3>
          <p className="mt-3 text-[15px] leading-[1.7]" style={{ color: "var(--muted)" }}>
            The paper proposes a behavioral biometrics approach to bot detection that models the physics of human
            mouse motion and keystroke timing rather than relying on request-level signals alone. Evaluated against
            simulated and real interaction traces, it demonstrates that motion-dynamics features carry enough signal
            to separate human sessions from scripted ones without any client-side fingerprinting.
          </p>
          {siteConfig.ieeePaperUrl ? (
            <a
              href={siteConfig.ieeePaperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-pill px-6 py-3 text-sm font-bold text-white"
              style={{ background: "var(--ink-blue)" }}
            >
              Read on IEEE Xplore ↗
            </a>
          ) : (
            <p className="font-mono mt-5 text-[11px]" style={{ color: "var(--subtle)" }}>
              Permanent IEEE Xplore link pending indexing — link will appear here once available.
            </p>
          )}
          <p className="font-mono mt-4 text-[10px]" style={{ color: "var(--subtle)" }}>
            {siteConfig.ieeeMember}
          </p>
        </div>
      </Reveal>

      <p className="mt-6 text-sm" style={{ color: "var(--subtle)" }}>
        More write-ups on RAG architecture and MLOps in progress — no fixed date.
      </p>
    </section>
  );
}
