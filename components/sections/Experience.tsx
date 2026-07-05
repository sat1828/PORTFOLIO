"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { experience } from "@/data/site";

export default function Experience() {
  const [open, setOpen] = useState(false);

  return (
    <section id="experience" className="px-6 py-section md:px-11" style={{ maxWidth: 960, margin: "0 auto" }}>
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
          Experience
        </p>
        <h2 className="font-display mt-2 text-[clamp(30px,3.8vw,52px)] leading-[1.1] tracking-[-0.01em]">
          Time on the job.
        </h2>
      </Reveal>

      <div className="relative mt-10 border-l pl-[60px]" style={{ borderColor: "var(--border)" }}>
        <Reveal>
          <div className="relative">
            <span
              className="absolute -left-[68px] top-2 h-3 w-3 rounded-full"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
            />
            <div
              className="rounded-lg p-6"
              style={{ background: "var(--surface)", border: "1px solid var(--border)", boxShadow: "var(--elevate-1)" }}
            >
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="text-base font-bold">{experience.internship.title}</h3>
                <span style={{ color: "var(--accent)" }}>· {experience.internship.company}</span>
              </div>
              <div className="mt-2 flex gap-2">
                {[experience.internship.location, experience.internship.dates].map((chip) => (
                  <span
                    key={chip}
                    className="font-mono rounded-pill px-2.5 py-1 text-[11px]"
                    style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <ul className="mt-4 space-y-2">
                {experience.internship.bullets.map((b) => (
                  <li key={b} className="text-sm" style={{ color: "var(--muted)" }}>
                    <span style={{ color: "var(--accent)" }}>→ </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal index={1}>
          <div className="relative mt-6">
            <span
              className="absolute -left-[68px] top-2 h-3 w-3 rounded-full"
              style={{ background: "var(--ink-blue)" }}
            />
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="glass flex w-full items-center justify-between rounded-lg px-6 py-4 text-left"
            >
              <span className="font-semibold">Job Simulations ({experience.simulations.length})</span>
              <span
                className="text-lg transition-transform"
                style={{ transform: open ? "rotate(180deg)" : "none" }}
              >
                ⌄
              </span>
            </button>
            {open && (
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {experience.simulations.map((sim) => (
                  <div
                    key={sim.company + sim.track}
                    className="rounded-md p-4"
                    style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                  >
                    <p className="text-sm font-semibold">{sim.company}</p>
                    <p className="font-mono text-[11px]" style={{ color: "var(--accent)" }}>{sim.track}</p>
                    <p className="font-mono mt-1 text-[10px]" style={{ color: "var(--muted)" }}>{sim.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
