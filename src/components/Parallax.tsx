"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Subtle vertical parallax. Moves its child by `speed` × scroll distance
 * while it is near the viewport. Disabled for reduced motion.
 */
export function Parallax({
  children,
  speed = 0.12,
  minWidth = 768,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  /** Below this viewport width the effect is off (stacked mobile layouts). */
  minWidth?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.innerWidth < minWidth) {
        el.style.transform = "";
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed, minWidth]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
