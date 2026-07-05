"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import HeroSceneLoader from "@/components/ui/HeroSceneLoader";
import CountUp from "@/components/ui/CountUp";
import AmbientField from "@/components/ui/AmbientField";
import { siteConfig } from "@/data/site";

interface GithubStats {
  repos: number | null;
}

export default function Hero() {
  const [repoCount, setRepoCount] = useState<number>(siteConfig.stats.publicReposFallback);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GithubStats | null) => {
        if (!cancelled && data?.repos) setRepoCount(data.repos);
      })
      .catch(() => {
        // Fallback constant already set — fail silently, badge below communicates cache state elsewhere.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = [
    { value: siteConfig.stats.sgpa, label: "SGPA", numeric: false },
    { value: repoCount, label: "Public Repos", numeric: true },
    { value: siteConfig.stats.ieeePapers, label: "IEEE Paper", numeric: true },
    { value: siteConfig.stats.streakDays, label: "Day Streak", numeric: true },
    { value: siteConfig.stats.jobSimulations, label: "Job Simulations", numeric: true },
  ];

  return (
    <section
      id="top"
      className="relative grid min-h-screen items-center gap-14 overflow-hidden px-6 pb-[72px] pt-[130px] md:gap-16 md:px-11 lg:grid-cols-[1.3fr_1fr]"
    >
      <AmbientField variant="hero" />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
          Bhubaneswar, India · Open to AI/ML &amp; Computer Vision roles
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="font-display mt-4 text-hero font-normal leading-[1.02] tracking-[-0.02em]"
        >
          Satyajit Parida — <em className="gradient-text-accent not-italic italic">building</em>{" "}
          AI systems that <em className="gradient-text-accent italic">actually ship.</em>
        </motion.h1>

        <p className="mt-6 max-w-[480px] text-[17px] leading-[1.7]" style={{ color: "var(--muted)" }}>
          Final-year CSE student. IEEE-published researcher. I design agentic RAG pipelines,
          real-time MLOps loops, and edge-deployed computer-vision systems.
        </p>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <MagneticButton
            as="a"
            href="#work"
            className="relative inline-flex rounded-pill px-8 py-[15px] text-[15px] font-bold text-white"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-pill"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))", boxShadow: "var(--elevate-accent)", zIndex: -1 }}
            />
            View Work →
          </MagneticButton>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center rounded-pill border-[1.5px] px-8 py-[15px] text-[15px] font-bold transition-colors"
            style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--ink)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--ink)";
            }}
          >
            Get in touch
          </a>
        </div>

        <div
          className="mt-7 inline-flex items-center gap-[7px] rounded-pill px-[18px] py-[9px] text-[13px] font-medium"
          style={{ background: "var(--success-tint)", border: "1px solid rgba(74,122,94,0.25)", color: "var(--success)" }}
        >
          <span className="pulse-dot h-[7px] w-[7px] rounded-full" style={{ background: "var(--success)" }} />
          Open to internships &amp; full-time roles
        </div>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-[480px]">
        <HeroSceneLoader />
      </div>

      <div className="lg:col-span-2">
        <div
          className="glass elevate-premium flex flex-col divide-y divide-[color:var(--border)] overflow-hidden rounded-lg sm:flex-row sm:divide-x sm:divide-y-0"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex-1 px-3.5 py-5 text-center">
              <div className="font-display text-[34px] font-semibold" style={{ color: "var(--accent)" }}>
                {stat.numeric ? <CountUp value={stat.value as number} /> : stat.value}
              </div>
              <div className="font-mono mt-1 text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--muted)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
