"use client";
import { useEffect, useRef } from "react";

export function ScrollSlide({
  children,
  from = "left",
  distance = 160,
  className = "",
}: {
  children: React.ReactNode;
  from?: "left" | "right";
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.style.transform = "translate3d(0, 0, 0)";
      el.style.opacity = "1";
      return;
    }

    const sign = from === "left" ? -1 : 1;
    let raf = 0;
    let current = computeTarget();
    let running = false;

    function computeTarget() {
      const rect = el!.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const startY = vh * 1.04;
      const endY = vh * 0.28;
      const raw = (startY - rect.top) / (startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      return 1 - Math.pow(1 - clamped, 2.4);
    }

    function apply(value: number) {
      const x = (1 - value) * distance * sign;
      const opacity = 0.2 + value * 0.8;
      el!.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      el!.style.opacity = opacity.toFixed(3);
    }

    function tick() {
      const target = computeTarget();
      const diff = target - current;
      if (Math.abs(diff) < 0.001) {
        current = target;
        apply(current);
        running = false;
        return;
      }
      // Smooth inertia damping (GSAP-like glide) with zero React re-renders
      current += diff * 0.095;
      apply(current);
      raf = requestAnimationFrame(tick);
    }

    function start() {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    }

    apply(current);
    window.addEventListener("scroll", start, { passive: true });
    window.addEventListener("resize", start, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", start);
      window.removeEventListener("resize", start);
    };
  }, [distance, from]);

  return (
    <div ref={ref} className={`scroll-slide ${className}`.trim()}>
      {children}
    </div>
  );
}
