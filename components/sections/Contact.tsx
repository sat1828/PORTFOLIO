"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import AmbientField from "@/components/ui/AmbientField";
import { siteConfig } from "@/data/site";

const SOCIALS = [
  { name: "LinkedIn", url: siteConfig.social.linkedin, color: "#0A66C2" },
  { name: "GitHub", url: siteConfig.social.github, color: "#24292e" },
  { name: "LeetCode", url: siteConfig.social.leetcode, color: "#FFA116" },
  { name: "Kaggle", url: siteConfig.social.kaggle, color: "#20BEFF" },
];

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // Clipboard API may be unavailable (e.g. insecure context) — fail silently, link still works.
        }
      }}
      className="rounded-pill border-[1.5px] px-4 py-2 text-xs font-semibold"
      style={{ borderColor: "var(--border)", color: copied ? "var(--success)" : "var(--ink)" }}
      aria-label={`Copy ${label}`}
    >
      {copied ? "✓ Copied" : "⎘ Copy"}
    </button>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-section md:px-11" style={{ minHeight: "80vh" }}>
      <AmbientField variant="soft" />
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <h2 className="font-display text-center text-[clamp(38px,5.5vw,72px)] leading-[1.1]">
            Let&apos;s build <em className="italic" style={{ color: "var(--accent)" }}>something</em> worth shipping.
          </h2>
          <p className="mt-3 text-center" style={{ color: "var(--muted)" }}>
            Open to AI/ML, Computer Vision, and MLOps roles — internships and full-time.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, cta: "Send email" },
            { label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}`, cta: "Call" },
            {
              label: "Schedule",
              value: "Quick intro call, no pressure",
              href: `mailto:${siteConfig.email}?subject=${encodeURIComponent("Quick intro call")}`,
              cta: "Schedule a call",
            },
          ].map((tile, i) => (
            <Reveal key={tile.label} index={i}>
              <div
                className="glass-liquid rounded-lg p-6 text-center transition-shadow"
                style={{ boxShadow: "var(--elevate-1), inset 0 1px 0 0 rgba(255,255,255,0.5)" }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "var(--elevate-accent), inset 0 1px 0 0 rgba(255,255,255,0.5)")}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "var(--elevate-1), inset 0 1px 0 0 rgba(255,255,255,0.5)")}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--subtle)" }}>
                  {tile.label}
                </p>
                <p className="mt-2 text-sm font-medium">{tile.value}</p>
                <div className="mt-4 flex flex-col items-center gap-2">
                  {tile.label === "Schedule" ? (
                    <MagneticButton
                      as="a"
                      href={tile.href}
                      className="rounded-pill px-5 py-2.5 text-xs font-bold text-white"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-pill"
                        style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
                      />
                      {tile.cta}
                    </MagneticButton>
                  ) : (
                    <a
                      href={tile.href}
                      className="rounded-pill px-5 py-2.5 text-xs font-bold text-white"
                      style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
                    >
                      {tile.cta}
                    </a>
                  )}
                  {tile.label !== "Schedule" && <CopyButton value={tile.value} label={tile.label} />}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal index={3}>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-pill border-[1.5px] px-5 py-2.5 text-sm font-semibold transition-colors"
                style={{ borderColor: "var(--border)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = s.color;
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.borderColor = s.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--ink)";
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                {s.name}
              </a>
            ))}
            {siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-pill px-5 py-2.5 text-sm font-semibold text-white"
                style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
              >
                Resume
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
