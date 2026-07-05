"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectSVG } from "@/components/ui/ProjectSVGs";
import type { FeaturedProject } from "@/data/projects";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: FeaturedProject | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const c = project?.accent === "inkblue" ? "var(--ink-blue)" : "var(--accent)";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
          style={{ background: "rgba(22,20,15,0.7)", backdropFilter: "blur(14px)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="max-h-[88vh] w-full max-w-[880px] overflow-y-auto rounded-xl"
            style={{ background: "var(--surface)", boxShadow: "var(--elevate-3)" }}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative p-8">
              <button
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full text-lg"
                style={{ background: "var(--surface-2)" }}
              >
                ×
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-12">
                <span className="font-mono rounded-pill px-2.5 py-1 text-[10px]" style={{ background: "var(--surface-2)" }}>
                  {String(project.order).padStart(2, "0")}/09
                </span>
                <span className="font-mono rounded-pill px-2.5 py-1 text-[10px]" style={{ background: `${c}22`, color: c }}>
                  {project.tag}
                </span>
              </div>

              <h3 id="project-modal-title" className="font-display mt-3 text-[32px] font-normal">
                {project.name}
              </h3>
              <p className="mt-1" style={{ color: "var(--muted)" }}>{project.tagline}</p>

              <div className="mt-6 h-[260px] w-full rounded-lg" style={{ background: "var(--surface-2)" }}>
                <ProjectSVG variant={project.svg} accent={project.accent} large />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {project.metrics.map((m) => (
                  <div
                    key={m}
                    className="rounded-md p-4 text-[13px] font-mono"
                    style={{ background: `${c}0C`, border: `1px solid ${c}22` }}
                  >
                    {m}
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.1em]" style={{ color: "var(--subtle)" }}>
                  Technical deep-dive
                </h4>
                <p className="mt-2 text-[15px] leading-[1.75]" style={{ color: "var(--muted)" }}>
                  {project.deepDive}
                </p>
              </div>

              <div className="mt-6 rounded-md border-l-4 p-5 italic" style={{ borderColor: c, background: "var(--surface-2)" }}>
                {project.whyItMatters}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="font-mono rounded-pill px-3 py-1.5 text-xs" style={{ background: "var(--surface-2)" }}>
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex gap-3">
                {project.public && (
                  <a
                    href={`https://github.com/sat1828/${project.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-pill px-6 py-3 text-sm font-bold"
                    style={{ background: "var(--ink)", color: "var(--bg)" }}
                  >
                    GitHub ↗
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-pill px-6 py-3 text-sm font-bold text-white"
                    style={{ background: c }}
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
