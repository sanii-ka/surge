import type { Metadata } from "next";
import Image from "next/image";
import { Finder } from "@/components/Finder";
import { ToolsWidgets } from "@/components/ToolsWidgets";
import { SITE_MEDIA } from "@/lib/media";

export const metadata: Metadata = {
  title: "Tools",
  description: "Find a solution, compare offerings and estimate time savings locally.",
};

export default function ToolsPage() {
  return (
    <>
      <section className="guides-hero">
        <div className="container">
          <div className="guides-hero-banner">
            <Image
              src={SITE_MEDIA.retail.src}
              alt=""
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="guides-hero-img"
            />
            <div className="guides-hero-scrim" aria-hidden="true" />
            <div className="guides-hero-copy">
              <h1>Plan the next practical step.</h1>
              <p className="guides-hero-lede">
                These tools run entirely in your browser. They do not save personal details or gate
                results behind a form.
              </p>
              <nav className="tools-jump-nav" aria-label="Jump to tool">
                <a href="#compare" className="tools-jump-link">Compare offerings</a>
                <a href="#estimator" className="tools-jump-link">Time estimator</a>
                <a href="#find-solution" className="tools-jump-link">Find my solution</a>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <ToolsWidgets />

      <section className="band how-stage-band" id="find-solution">
        <div className="container" style={{ maxWidth: 780 }}>
          <div className="dual-stage-head">
            <h2>Find my solution</h2>
          </div>
          <Finder />
        </div>
      </section>
    </>
  );
}
