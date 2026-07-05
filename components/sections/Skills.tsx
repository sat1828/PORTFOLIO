"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import AmbientField from "@/components/ui/AmbientField";
import { skillCategories, skillProjectMap } from "@/data/skills";
import { featuredProjects } from "@/data/projects";

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const relatedProjects = activeSkill
    ? (skillProjectMap[activeSkill] || [])
        .map((id) => featuredProjects.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => !!p)
    : [];

  return (
    <section id="skills" className="relative overflow-hidden px-6 py-section md:px-11" style={{ background: "var(--bg)" }}>
      <AmbientField variant="soft" />
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
            Toolbox
          </p>
          <h2 className="font-display mt-2 text-[clamp(30px,3.8vw,52px)] leading-[1.1] tracking-[-0.01em]">
            What I reach for, <em className="italic" style={{ color: "var(--accent)" }}>organised by intent.</em>
          </h2>
          <p className="mt-2" style={{ color: "var(--muted)" }}>
            Click any skill to see what it was actually used to build.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => {
            const c = cat.accent === "inkblue" ? "var(--ink-blue)" : "var(--accent)";
            return (
              <Reveal key={cat.id} index={i}>
                <div
                  className="card-lift gradient-border rounded-lg p-[22px]"
                  style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-[12px] text-lg"
                    style={{ background: `${c}18`, color: c }}
                  >
                    {cat.icon}
                  </div>
                  <h3 className="font-display mt-3 text-lg">{cat.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <button
                        key={skill}
                        onClick={() => setActiveSkill(skill)}
                        className="font-mono rounded-pill px-3 py-1.5 text-xs font-medium transition-all"
                        style={{ background: `${c}14`, color: c, border: `1px solid ${c}22` }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = c;
                          e.currentTarget.style.color = "white";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = `${c}14`;
                          e.currentTarget.style.color = c;
                        }}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeSkill && (
          <motion.div
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
            style={{ background: "rgba(22,20,15,0.7)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveSkill(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="glass w-full max-w-md rounded-xl p-8"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-[32px] italic">{activeSkill}</h3>
              <p className="font-mono mt-1 text-xs" style={{ color: "var(--accent)" }}>
                What Satyajit built with {activeSkill}
              </p>
              {relatedProjects.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {relatedProjects.map((p) => (
                    <span key={p.id} className="font-mono rounded-pill px-3 py-1.5 text-xs" style={{ background: "var(--surface-2)" }}>
                      {p.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm" style={{ color: "var(--muted)" }}>
                  Used across archive-grid projects — see the Archive section below.
                </p>
              )}
              <p className="font-mono mt-4 inline-block rounded-pill px-3 py-1.5 text-[11px]" style={{ background: "var(--surface-2)" }}>
                Used in {relatedProjects.length || "several"} project{relatedProjects.length === 1 ? "" : "s"}
              </p>
              <button
                onClick={() => setActiveSkill(null)}
                className="mt-6 block w-full rounded-pill py-2.5 text-sm font-bold text-white"
                style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
