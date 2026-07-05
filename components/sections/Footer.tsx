"use client";

export default function Footer() {
  return (
    <footer
      className="grid grid-cols-1 items-center gap-4 border-t px-6 py-9 text-center md:grid-cols-3 md:px-11 md:text-left"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>
        Designed &amp; built by Satyajit Parida · Bhubaneswar, India
      </p>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className="mx-auto flex h-[38px] w-[38px] items-center justify-center rounded-full text-xs font-extrabold text-white transition-transform hover:-translate-y-[3px]"
        style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
      >
        SP
      </button>

      <p className="font-mono text-[11px] opacity-60 md:text-right" style={{ color: "var(--muted)" }}>
        Built with intent. No templates.
      </p>
    </footer>
  );
}
