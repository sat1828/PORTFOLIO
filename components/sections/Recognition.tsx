"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { recognition, certifications, siteConfig } from "@/data/site";

const accentVarMap = {
  inkblue: "var(--ink-blue)",
  success: "var(--success)",
  accent: "var(--accent)",
  warn: "var(--warn)",
};

function StreakBars() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const bars = Array.from({ length: 26 }, (_, i) => 30 + Math.round(Math.sin(i * 0.7) * 20 + (i % 5) * 6));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-3 flex h-12 items-end gap-1">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm transition-all"
          style={{
            height: visible ? `${h}%` : "0%",
            background: "var(--warn)",
            transitionDuration: "500ms",
            transitionDelay: `${i * 15}ms`,
          }}
        />
      ))}
    </div>
  );
}

export default function Recognition() {
  return (
    <section className="px-6 py-section md:px-11" style={{ maxWidth: 1240, margin: "0 auto" }}>
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
          Recognition
        </p>
        <h2 className="font-display mt-2 text-[clamp(30px,3.8vw,52px)] leading-[1.1] tracking-[-0.01em]">
          Proof, not adjectives.
        </h2>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {recognition.map((item, i) => (
          <Reveal key={item.label} index={i}>
            <div
              className="card-lift h-full rounded-md border-l-4 p-5"
              style={{ background: "var(--surface)", borderLeftColor: accentVarMap[item.accent] }}
            >
              {item.label === "100-Day Streak" ? (
                <div>
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full text-xl"
                      style={{ background: "var(--warn-tint)" }}
                      aria-hidden="true"
                    >
                      🔥
                    </div>
                    <span className="font-display text-[40px]" style={{ color: "var(--warn)" }}>
                      {siteConfig.stats.streakDays}
                    </span>
                  </div>
                  <StreakBars />
                  <p className="font-mono mt-2 text-[10px]" style={{ color: "var(--muted)" }}>
                    100-day problem-solving streak — measured discipline, not a highlight reel.
                  </p>
                </div>
              ) : (
                <p className="font-semibold">{item.label}</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="font-display mt-14 text-xl">Certifications</h3>
      </Reveal>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} index={i % 6}>
            <div
              className="card-lift flex h-full items-start gap-3 rounded-md p-4"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[11px] font-bold text-white"
                style={{ background: cert.issuerColor }}
              >
                {cert.issuer.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold" style={{ color: cert.issuerColor }}>
                  {cert.issuer}
                </p>
                <p className="mt-0.5 text-sm font-medium">{cert.title}</p>
                <p className="font-mono mt-0.5 text-[10px]" style={{ color: "var(--subtle)" }}>{cert.date}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
