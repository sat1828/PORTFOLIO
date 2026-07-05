"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/lib/useTheme";
import { siteConfig } from "@/data/site";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#archive", label: "Archive" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => !!el
    );
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`glass fixed left-0 right-0 top-0 z-[100] transition-all duration-base ease-standard ${
        scrolled
          ? "mx-auto mt-[14px] w-fit rounded-pill px-5 py-2 shadow-elevate-2 left-1/2 -translate-x-1/2"
          : "w-full px-6 py-[18px] md:px-11 shadow-[0_1px_16px_rgba(22,20,15,0.05)]"
      }`}
    >
      <nav className="flex items-center gap-6" aria-label="Primary">
        <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="Satyajit Parida, back to top">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-extrabold text-white shadow-[0_4px_12px_var(--accent-glow)]"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-light))" }}
          >
            SP
          </span>
          {!scrolled && (
            <span className="font-display italic text-[17px] hidden sm:inline">Satyajit</span>
          )}
        </a>

        <ul className="hidden md:flex items-center gap-1 mx-auto">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-pill px-3.5 py-2 text-sm font-medium transition-colors duration-fast"
                style={{
                  color: active === link.href ? "var(--accent)" : "var(--muted)",
                  background: active === link.href ? "var(--accent-tint)" : "transparent",
                  fontWeight: active === link.href ? 600 : 500,
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3 ml-auto">
          <ThemeSwitch theme={theme} onToggle={toggle} />
          {siteConfig.resumeUrl && (
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-pill px-5 py-2.5 text-[13px] font-bold text-white transition-all duration-fast hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))", boxShadow: "var(--elevate-accent)" }}
              onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(0.92)")}
              onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}
            >
              Resume ↗
            </a>
          )}
        </div>

        <button
          className="md:hidden ml-auto flex h-9 w-9 flex-col items-center justify-center gap-1.5"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span
            className="block h-[1.5px] w-5 bg-current transition-all duration-fast"
            style={{ transform: mobileOpen ? "translateY(6px) rotate(45deg)" : "none" }}
          />
          <span
            className="block h-[1.5px] w-5 bg-current transition-all duration-fast"
            style={{ opacity: mobileOpen ? 0 : 1 }}
          />
          <span
            className="block h-[1.5px] w-5 bg-current transition-all duration-fast"
            style={{ transform: mobileOpen ? "translateY(-6px) rotate(-45deg)" : "none" }}
          />
        </button>
      </nav>

      {mobileOpen && (
        <div className="glass md:hidden mt-3 rounded-lg p-4 flex flex-col gap-1">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-4 py-3 text-sm font-medium"
              style={{ color: "var(--ink)" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm font-medium">Theme</span>
            <ThemeSwitch theme={theme} onToggle={toggle} />
          </div>
          {siteConfig.resumeUrl && (
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-pill mx-4 mt-1 px-5 py-3 text-center text-[13px] font-bold text-white"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
            >
              Resume ↗
            </a>
          )}
        </div>
      )}
    </header>
  );
}

function ThemeSwitch({ theme, onToggle }: { theme: string; onToggle: () => void }) {
  const isDark = theme === "dark";
  return (
    <button
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      onClick={onToggle}
      className="relative h-6 w-11 rounded-pill transition-colors duration-base ease-spring"
      style={{
        background: isDark ? "var(--accent)" : "var(--surface)",
        border: "1.5px solid var(--border)",
      }}
    >
      <span
        className="absolute top-[2px] flex h-[18px] w-[18px] items-center justify-center rounded-full text-[10px] transition-all duration-base ease-spring"
        style={{
          left: isDark ? "calc(100% - 20px)" : "2px",
          background: "var(--surface)",
          boxShadow: "var(--elevate-1)",
        }}
      >
        {isDark ? "🌙" : "☀️"}
      </span>
    </button>
  );
}
