"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ProjectModalTrigger } from "@/components/ProjectModalTrigger";
import { ArrowRightIcon } from "@/components/Icons";
import { SITE_MEDIA } from "@/lib/media";

export function HeroStage({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let raf = 0;
    function update() {
      const vh = window.innerHeight || 1;
      const y = window.scrollY;
      const next = Math.min(1, Math.max(0, y / vh));
      setProgress(next);
    }

    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const bgScale = (1 + progress * 0.07).toFixed(4);
  const bgTranslate = (progress * 44).toFixed(1);
  const copyTranslate = (progress * -56).toFixed(1);
  const copyOpacity = Math.max(0, 1 - progress * 1.15).toFixed(3);
  const scrimOpacity = (0.62 + progress * 0.28).toFixed(3);

  return (
    <div className="hero-curtain-container hero-snap-top" ref={containerRef}>
      <section className="hero-sticky" aria-label="Introduction">
        <div
          className="hero-bg-media"
          aria-hidden="true"
          style={{
            transform: `translate3d(0, ${bgTranslate}px, 0) scale(${bgScale})`,
          }}
        >
          <Image
            src={SITE_MEDIA.hero.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-bg-img"
          />
        </div>
        <div
          className="hero-bg-scrim"
          aria-hidden="true"
          style={{ opacity: Number(scrimOpacity) }}
        />

        <div
          className="container hero-sticky-inner"
          style={{
            transform: `translate3d(0, ${copyTranslate}px, 0)`,
            opacity: Number(copyOpacity),
          }}
        >
          <div className="hero-clean-content">
            <h1 className="hero-overlay-title">
              <span className="hero-line-mask">
                <span className="hero-line hero-line-1">Websites and software</span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line hero-line-2">built around how you work.</span>
              </span>
            </h1>
            <p className="hero-overlay-lede hero-fade-item hero-delay-lede">
              Sell online, keep stock up to date, or follow up with every enquiry. Practical
              websites, business software and workflow automations designed for growing businesses.
            </p>
            <div className="btn-row hero-fade-item hero-delay-actions">
              <Link
                className="btn btn-lg btn-hero-primary"
                href="/find-my-solution"
                data-analytics-action="hero-find"
                data-analytics-placement="hero"
              >
                <span>Find my solution</span>
                <ArrowRightIcon size={16} />
              </Link>
              <ProjectModalTrigger
                className="btn btn-lg btn-hero-secondary"
                analyticsAction="hero-discuss"
                analyticsPlacement="hero"
              >
                Discuss a project
              </ProjectModalTrigger>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 slides smoothly upward OVER the hero background image */}
      <div className="outcome-sheet">{children}</div>
    </div>
  );
}
