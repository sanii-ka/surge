"use client";
import { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@/components/Icons";

export type IndustrySlide = {
  index: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  offerings: { id: string; title: string; slug: string }[];
};

export function IndustryRotator({ slides }: { slides: IndustrySlide[] }) {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const currentSlide = slides[active];

  return (
    <div
      className="hrect-wrapper"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      aria-label="Industries showcase"
    >
      <div className="hrect-row">
        <button
          type="button"
          className="hrect-side-arrow"
          aria-label="Previous industry"
          onClick={prev}
        >
          <span style={{ transform: "rotate(180deg)", display: "inline-flex" }}>
            <ArrowRightIcon size={20} />
          </span>
        </button>

        <div className="hrect-viewport">
          <div
            className="hrect-track"
            style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}
          >
            {slides.map((slide, idx) => (
              <div
                key={slide.index}
                className="hrect-slide"
                aria-hidden={idx !== active}
              >
                <div className="hrect-media">
                  <Image
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 820px) 100vw, 520px"
                    className="hrect-img"
                  />
                  <span className="hrect-badge num">{slide.index}</span>
                </div>
                <div className="hrect-body">
                  <h2>{slide.title}</h2>
                  <p className="hrect-summary">{slide.summary}</p>
                  <div className="hrect-links">
                    {slide.offerings.map((item) => (
                      <Link
                        key={item.id}
                        href={`/solutions/${item.slug}`}
                        className="hrect-link"
                        tabIndex={idx !== active ? -1 : undefined}
                      >
                        <span>{item.title}</span>
                        <ArrowRightIcon size={14} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="hrect-side-arrow"
          aria-label="Next industry"
          onClick={next}
        >
          <ArrowRightIcon size={20} />
        </button>
      </div>

      <div className="hrect-footer">
        <div className="ind-dots" role="tablist" aria-label="Choose slide">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-label={`Show ${s.title}`}
              aria-selected={i === active}
              className={i === active ? "ind-dot is-active" : "ind-dot"}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
        <span className="ind-counter num" aria-live="polite">
          {currentSlide.index} / 0{slides.length}
        </span>
      </div>
    </div>
  );
}
