"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, type RootState } from "@react-three/fiber";
import * as THREE from "three";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const listener = () => setReduced(mq.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);
  return reduced;
}

function Icosahedron({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const isMobile = useRef(false);

  useEffect(() => {
    isMobile.current = window.innerWidth < 768;
    if (isMobile.current || reducedMotion) return; // Part 3: no mousemove listener bound on mobile at all.

    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  useFrame(() => {
    const g = group.current;
    if (!g || reducedMotion) return;
    g.rotation.y += 0.0009;
    g.rotation.x += 0.0004;
    if (!isMobile.current) {
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, g.rotation.y + mouse.current.x * 0.3, 0.02);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, g.rotation.x + mouse.current.y * 0.3, 0.02);
    }
  });

  return (
    <group ref={group} rotation={reducedMotion ? [0.4, 0.6, 0] : undefined}>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#B8622B" wireframe transparent opacity={0.5} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color="#1F3A5F" transparent opacity={0.06} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const reducedMotion = useReducedMotion();
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={(state: RootState) => {
        state.gl.setClearColor(0x000000, 0);
      }}
    >
      <Icosahedron reducedMotion={reducedMotion} />
    </Canvas>
  );
}
