"use client";

import Reveal from "@/components/ui/Reveal";
import { softSkills } from "@/data/site";

export default function SoftSkills() {
  return (
    <section
      className="border-t px-6 py-section md:px-11"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
            {"< Soft_Skills />"}
          </p>
          <h2 className="font-display mt-2 text-[clamp(30px,3.8vw,52px)] leading-[1.1] tracking-[-0.01em]">
            Beyond the code.
          </h2>
          <p className="mt-2" style={{ color: "var(--muted)" }}>
            Hover or focus each tile to see the proof.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {softSkills.map((skill, i) => (
            <Reveal key={skill.id} index={i}>
              <div className="flip-tile" tabIndex={0} role="button" aria-label={`${skill.name}. Focus to reveal proof.`}>
                <div className="flip-tile-inner">
                  <div
                    className="flip-tile-face flex flex-col items-center justify-center text-center"
                    style={{ background: "var(--surface-2)" }}
                  >
                    <span className="text-xl" style={{ color: "var(--accent)" }}>{skill.icon}</span>
                    <p className="mt-2 text-sm font-semibold">{skill.name}</p>
                    <p className="font-mono mt-1 text-[10px]" style={{ color: "var(--subtle)" }}>hover to reveal →</p>
                  </div>
                  <div className="flip-tile-face flip-tile-face--back flex flex-col justify-center">
                    <p className="text-sm font-semibold" style={{ color: "var(--accent-light)" }}>{skill.name}</p>
                    <p className="mt-2 text-[12.5px] leading-[1.5]" style={{ color: "var(--inverse-text)" }}>{skill.proof}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
