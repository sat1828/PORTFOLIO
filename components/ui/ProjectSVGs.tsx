import type { CSSProperties } from "react";
import type { AccentKey } from "@/data/projects";

function accentVar(a: AccentKey) {
  return a === "accent" ? "var(--accent)" : "var(--ink-blue)";
}

export function ProjectSVG({
  variant,
  accent,
  large = false,
}: {
  variant: string;
  accent: AccentKey;
  large?: boolean;
}) {
  const c = accentVar(accent);
  const vb = large ? "0 0 660 260" : "0 0 400 200";
  const props = { viewBox: vb, className: "h-full w-full", "aria-hidden": true as const };

  switch (variant) {
    case "shield":
      // Behavioral biometrics: a cursor tracing a path, a live keystroke heatmap, a bot-score gauge.
      return (
        <svg {...props}>
          <path
            d="M20 100 Q 100 40 180 100 T 340 90"
            fill="none"
            stroke={c}
            strokeWidth="1.5"
            opacity="0.7"
            className="svg-dash-flow"
          />
          <circle cx="20" cy="100" r="4" fill={c} className="svg-pulse-scale" />
          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 7 }).map((__, col) => (
              <rect
                key={`${row}-${col}`}
                x={30 + col * 20}
                y={130 + row * 14}
                width="14"
                height="10"
                rx="2"
                fill={c}
                opacity={0.15 + ((row + col) % 4) * 0.15}
                className={`svg-pulse-soft svg-delay-${((row + col) % 5) + 1}`}
              />
            ))
          )}
          <path d="M260 60 A 60 60 0 0 1 380 60" fill="none" stroke="var(--ink)" strokeWidth="2" opacity="0.4" />
          <circle cx="320" cy="60" r="3.5" fill={c} className="svg-ring-ping" />
          <circle cx="320" cy="60" r="3.5" fill={c} />
        </svg>
      );

    case "claim":
      // A root agent dispatching to 5 children over conditional edges — sequential pulse down each branch.
      return (
        <svg {...props}>
          <circle cx="200" cy="40" r="10" fill={c} opacity="0.9" className="svg-pulse-scale" />
          {[80, 140, 200, 260, 320].map((x, i) => (
            <g key={x}>
              <line
                x1="200"
                y1="50"
                x2={x}
                y2="150"
                stroke={c}
                strokeWidth="1.4"
                className={`svg-dash-flow svg-delay-${i + 1}`}
                opacity="0.6"
              />
              <circle cx={x} cy="155" r="7" fill={c} opacity="0.8" className={`svg-pulse-soft svg-delay-${i + 1}`} />
            </g>
          ))}
        </svg>
      );

    case "fraud":
      // A live scoring stream with one anomaly ping, and pipeline stages lighting up left to right.
      return (
        <svg {...props}>
          <line x1="20" y1="60" x2="380" y2="60" stroke="var(--ink)" strokeWidth="0.5" opacity="0.08" />
          <line x1="20" y1="100" x2="380" y2="100" stroke="var(--ink)" strokeWidth="0.5" opacity="0.08" />
          <line x1="20" y1="140" x2="380" y2="140" stroke="var(--ink)" strokeWidth="0.5" opacity="0.08" />
          <polyline
            points="20,110 70,95 120,120 170,60 220,130 270,100 320,115 380,90"
            fill="none"
            stroke={c}
            strokeWidth="1.8"
            strokeDasharray="480"
            className="svg-draw-in"
            style={{ "--draw-len": 480 } as CSSProperties}
          />
          <circle cx="170" cy="60" r="5" fill={c} />
          <circle cx="170" cy="60" r="5" fill={c} className="svg-ring-ping" />
          {[40, 130, 220, 310].map((x, i) => (
            <rect key={x} x={x} y="165" width="30" height="16" rx="3" fill={c} opacity="0.2" className={`svg-pulse-soft svg-delay-${i + 1}`} />
          ))}
        </svg>
      );

    case "clause":
      // Documents flowing through retrieve -> rerank -> verify, arrows advancing.
      return (
        <svg {...props}>
          {[50, 90, 130].map((y, i) => (
            <rect
              key={y}
              x="30"
              y={y - i * 10}
              width="34"
              height="42"
              rx="3"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="1.2"
              opacity="0.35"
              className={`svg-float svg-delay-${i + 1}`}
            />
          ))}
          {["Retrieve", "Rerank", "Verify"].map((label, i) => (
            <rect
              key={label}
              x={150 + i * 80}
              y="70"
              width="64"
              height="40"
              rx="6"
              fill={c}
              opacity="0.12"
              stroke={c}
              strokeWidth="1"
              className={`svg-pulse-soft svg-delay-${i + 2}`}
            />
          ))}
          <path d="M120 90 H150" stroke={c} strokeWidth="1.4" className="svg-dash-flow" />
          <path d="M214 90 H230" stroke={c} strokeWidth="1.4" className="svg-dash-flow svg-delay-2" />
          <path d="M294 90 H310" stroke={c} strokeWidth="1.4" className="svg-dash-flow svg-delay-3" />
        </svg>
      );

    case "reg":
      // Radar sweep with signal pings arriving from monitored sources.
      return (
        <svg {...props}>
          {[30, 55, 80].map((r) => (
            <circle key={r} cx="200" cy="100" r={r} fill="none" stroke={c} strokeWidth="1" opacity="0.3" />
          ))}
          <g className="svg-spin-slow">
            <line x1="200" y1="100" x2="200" y2="20" stroke={c} strokeWidth="1.2" opacity="0.45" />
          </g>
          {[{ x: 220, y: 70 }, { x: 160, y: 130 }, { x: 250, y: 140 }].map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="5" fill={c} className={`svg-pulse-soft svg-delay-${i + 1}`} />
              <circle cx={p.x} cy={p.y} r="5" fill="none" stroke={c} strokeWidth="1" className={`svg-ring-ping svg-delay-${i + 1}`} />
            </g>
          ))}
        </svg>
      );

    case "sentry":
      // A scanning line sweeps the frame, bounding box on the detected zone pulses.
      return (
        <svg {...props}>
          <rect x="40" y="30" width="320" height="140" rx="4" fill="none" stroke="var(--ink)" strokeWidth="1.4" opacity="0.4" />
          <rect
            x="160"
            y="70"
            width="70"
            height="90"
            fill="none"
            stroke={c}
            strokeWidth="1.6"
            className="svg-pulse-soft"
          />
          <path d="M175 70 v-15 h40 v15" fill="none" stroke={c} strokeWidth="1.4" opacity="0.7" />
          <polygon points="80,60 320,60 300,150 100,150" fill="none" stroke={c} strokeWidth="1" strokeDasharray="4 5" opacity="0.4" />
          <line x1="40" y1="35" x2="360" y2="35" stroke={c} strokeWidth="2" opacity="0.5" className="svg-sweep" />
        </svg>
      );

    case "support":
      // A 6-node pipeline lighting up left to right, like a request moving through the graph.
      return (
        <svg {...props}>
          {["Triage", "Supervisor", "KB", "Fraud", "Resolver", "Emailer"].map((label, i) => (
            <g key={label}>
              <rect
                x={20 + i * 58}
                y="85"
                width="46"
                height="30"
                rx="6"
                fill={c}
                opacity="0.14"
                stroke={c}
                strokeWidth="1"
                className={`svg-pulse-soft svg-delay-${(i % 5) + 1}`}
              />
              {i < 5 && (
                <line
                  x1={66 + i * 58}
                  y1="100"
                  x2={78 + i * 58}
                  y2="100"
                  stroke={c}
                  strokeWidth="1.4"
                  className={`svg-dash-flow svg-delay-${(i % 5) + 1}`}
                />
              )}
            </g>
          ))}
        </svg>
      );

    case "road":
      // A route being traced, a hazard pin dropping, a phone emitting a report signal.
      return (
        <svg {...props}>
          <polyline points="20,170 120,120 220,140 380,60" fill="none" stroke="var(--ink)" strokeWidth="2" opacity="0.35" />
          <polyline
            points="20,170 120,120 220,140 380,60"
            fill="none"
            stroke={c}
            strokeWidth="1.2"
            className="svg-dash-flow"
          />
          <circle cx="220" cy="140" r="6" fill={c} className="svg-float" />
          <path d="M220 140 v-16" stroke={c} strokeWidth="1.5" />
          <circle cx="300" cy="90" r="10" fill="none" stroke={c} strokeWidth="1.2" />
          <circle cx="300" cy="90" r="10" fill="none" stroke={c} strokeWidth="1.2" className="svg-ring-ping" />
        </svg>
      );

    case "docrag":
      // Documents chunking into an embedding stage, then feeding a locally-hosted model node.
      return (
        <svg {...props}>
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={30 + i * 8}
              y={40 + i * 8}
              width="50"
              height="64"
              rx="3"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="1.2"
              opacity="0.35"
              className={i === 2 ? "svg-float" : undefined}
            />
          ))}
          <rect x="150" y="70" width="80" height="40" rx="6" fill={c} opacity="0.14" stroke={c} strokeWidth="1" className="svg-pulse-soft" />
          <rect
            x="280"
            y="65"
            width="90"
            height="50"
            rx="6"
            fill={c}
            opacity="0.2"
            stroke={c}
            strokeWidth="1.2"
            className="svg-pulse-soft svg-delay-2"
          />
          <path d="M95 75 H150" stroke={c} strokeWidth="1.4" className="svg-dash-flow" />
          <path d="M230 90 H280" stroke={c} strokeWidth="1.4" className="svg-dash-flow svg-delay-2" />
        </svg>
      );

    default:
      return <svg {...props} />;
  }
}
