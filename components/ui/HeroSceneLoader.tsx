"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      <polygon
        points="200,60 320,140 280,300 120,300 80,140"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.2"
        opacity="0.5"
      />
      <polygon points="200,60 320,140 280,300" fill="var(--ink-blue)" opacity="0.05" />
    </svg>
  ),
});

export default function HeroSceneLoader() {
  return (
    <div className="h-full w-full" role="img" aria-label="Rotating wireframe icosahedron, decorative">
      <HeroScene />
    </div>
  );
}
