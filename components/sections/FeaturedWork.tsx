"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import AmbientField from "@/components/ui/AmbientField";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ProjectSVG } from "@/components/ui/ProjectSVGs";
import ProjectModal from "./ProjectModal";
import { featuredProjects, type FeaturedProject } from "@/data/projects";

export default function FeaturedWork() {
  const [active, setActive] = useState<FeaturedProject | null>(null);

  return (
    <section id="work" className="relative overflow-hidden px-6 py-section md:px-11" style={{ maxWidth: 1320, margin: "0 auto" }}>
      <AmbientField variant="soft" />
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
          Selected Work
        </p>
        <h2 className="font-display mt-2 text-[clamp(30px,3.8vw,52px)] leading-[1.1] tracking-[-0.01em]">
          Nine systems worth a closer look.
        </h2>
        <p className="mt-2" style={{ color: "var(--muted)" }}>
          Click any card for the full architecture breakdown.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project, i) => {
          const c = project.accent === "inkblue" ? "var(--ink-blue)" : "var(--accent)";
          return (
            <Reveal key={project.id} index={i}>
              <SpotlightCard
                spotlightColor={c}
                intensity={0.18}
                spotlightSize={260}
                borderGlow={0.38}
                proximity={88}
                smoothing={0.34}
                flare={false}
                className="card-lift gradient-border group flex h-full cursor-pointer flex-col overflow-hidden rounded-lg"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                onClick={() => setActive(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(project);
                  }
                }}
                aria-label={`View details for ${project.name}`}
              >
                <div
                  className="relative h-[180px] w-full overflow-hidden"
                  style={{ background: "var(--surface-2)" }}
                >
                  <div
                    className="absolute inset-0 z-10"
                    style={{
                      background: `radial-gradient(120% 100% at 15% 0%, ${c}14, transparent 60%)`,
                    }}
                  />
                  <ProjectSVG variant={project.svg} accent={project.accent} />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-12"
                    style={{ background: "linear-gradient(to top, var(--surface-2), transparent)" }}
                  />
                </div>

                <div className="flex flex-1 flex-col p-[22px]">
                  <div className="flex items-center gap-2">
                    <span className="font-mono glass rounded-pill px-2.5 py-1 text-[10px]">
                      {String(project.order).padStart(2, "0")}/09
                    </span>
                    <span className="font-mono rounded-pill px-2.5 py-1 text-[10px]" style={{ background: `${c}18`, color: c }}>
                      {project.tag}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-[21px]">{project.name}</h3>
                  <p className="mt-1.5 text-[13px]" style={{ color: "var(--muted)" }}>
                    {project.tagline}
                  </p>

                  <ul className="mt-3.5 space-y-1.5">
                    {project.metrics.map((m) => (
                      <li key={m} className="font-mono text-[11.5px]" style={{ color: "var(--muted)" }}>
                        <span style={{ color: c }}>→ </span>
                        {m}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((s) => (
                      <span
                        key={s}
                        className="font-mono rounded-pill px-2.5 py-1 text-[10.5px]"
                        style={{ background: "var(--surface-2)" }}
                      >
                        {s}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="font-mono rounded-pill px-2.5 py-1 text-[10.5px]" style={{ background: "var(--surface-2)" }}>
                        +{project.stack.length - 5} more
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex gap-3 pt-5 text-[13px] font-semibold">
                    {project.public && (
                      <a
                        href={`https://github.com/sat1828/${project.repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{ color: "var(--ink)" }}
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{ color: c }}
                      >
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
