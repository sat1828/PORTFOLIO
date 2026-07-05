"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";

export default function MagneticButton({
  children,
  className,
  href,
  onClick,
  as = "a",
  target,
  rel,
  type = "button",
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  as?: "a" | "button";
  target?: string;
  rel?: string;
  type?: "button" | "submit";
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const dist = Math.hypot(dx, dy);
    if (dist < 70) {
      el.style.transition = "";
      el.style.transform = `translate(${dx * 0.15}px, ${dy * 0.15}px)`;
    }
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)";
    el.style.transform = "translate(0,0)";
  };

  const sharedProps = {
    ref,
    className,
    onMouseMove,
    onMouseLeave,
  };

  if (as === "button") {
    return (
      <button {...sharedProps} type={type} onClick={onClick}>
        {children}
      </button>
    );
  }

  return (
    <a {...sharedProps} href={href} onClick={onClick} target={target} rel={rel}>
      {children}
    </a>
  );
}
