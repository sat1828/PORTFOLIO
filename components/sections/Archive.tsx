"use client";

import Reveal from "@/components/ui/Reveal";
import { archiveProjects } from "@/data/archive";

export default function Archive() {
  return (
    <section id="archive" className="px-6 py-section md:px-11" style={{ maxWidth: 1320, margin: "0 auto" }}>
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
          The Archive
        </p>
        <h2 className="font-display mt-2 text-[clamp(30px,3.8vw,52px)] leading-[1.1] tracking-[-0.01em]">
          28 more, shipped along the way.
        </h2>
        <p className="mt-2" style={{ color: "var(--muted)" }}>
          Smaller in scope. Still real code, not tutorials.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-[18px] sm:grid-cols-3 lg:grid-cols-4">
        {archiveProjects.map((project, i) => (
          <Reveal key={project.id} index={i % 8}>
            <div
              className="archive-card"
              tabIndex={0}
              role="button"
              aria-expanded="false"
              aria-label={`${project.name}, ${project.tag}. Focus to reveal description.`}
            >
              <div className="archive-card-inner">
                <div
                  className="archive-face flex flex-col items-center justify-center text-center"
                  style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
                >
                  <p className="text-[15px] font-bold">{project.name}</p>
                  <p className="font-mono mt-1.5 text-[10px] uppercase" style={{ color: "var(--muted)" }}>
                    {project.tag}
                  </p>
                </div>
                <div className="archive-face archive-face--back flex flex-col justify-between">
                  <p className="text-[11.5px] leading-[1.5]">{project.description}</p>
                  <div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {project.stack.slice(0, 4).map((s) => (
                        <span key={s} className="font-mono rounded-pill px-2 py-[3px] text-[9px]" style={{ background: "rgba(255,255,255,0.1)" }}>
                          {s}
                        </span>
                      ))}
                    </div>
                    {project.public && (
                      <a
                        href={`https://github.com/sat1828/${project.repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono mt-2 inline-block text-[10.5px] font-semibold underline"
                        style={{ color: "var(--accent-light)" }}
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="font-mono mt-6 text-[10.5px]" style={{ color: "var(--subtle)" }}>
        Link visibility is checked against github.com/sat1828 — a card only shows a GitHub link if the repo is
        confirmed public.
      </p>
    </section>
  );
}
