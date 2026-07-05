export default function AmbientField({ variant = "hero" }: { variant?: "hero" | "soft" }) {
  if (variant === "soft") {
    return (
      <div className="ambient-field" aria-hidden="true">
        <div
          className="ambient-blob ambient-blob-1"
          style={{
            width: 420,
            height: 420,
            left: "-8%",
            top: "-10%",
            background: "radial-gradient(circle, var(--accent-glow), transparent 70%)",
          }}
        />
        <div
          className="ambient-blob ambient-blob-2"
          style={{
            width: 380,
            height: 380,
            right: "-6%",
            bottom: "-12%",
            background: "radial-gradient(circle, var(--ink-blue-glow), transparent 70%)",
          }}
        />
      </div>
    );
  }

  return (
    <div className="ambient-field" aria-hidden="true">
      <div
        className="ambient-blob ambient-blob-1"
        style={{
          width: 560,
          height: 560,
          left: "-10%",
          top: "-15%",
          background: "radial-gradient(circle, var(--accent-glow), transparent 70%)",
        }}
      />
      <div
        className="ambient-blob ambient-blob-2"
        style={{
          width: 520,
          height: 520,
          right: "-12%",
          top: "5%",
          background: "radial-gradient(circle, var(--ink-blue-glow), transparent 70%)",
        }}
      />
      <div
        className="ambient-blob ambient-blob-3"
        style={{
          width: 340,
          height: 340,
          left: "35%",
          bottom: "-18%",
          background: "radial-gradient(circle, var(--accent-glow), transparent 72%)",
        }}
      />
    </div>
  );
}
