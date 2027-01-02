import type { Metadata } from "next";
import Link from "next/link";
import { SITE_MEDIA } from "@/lib/media";
import { MediaFrame } from "@/components/MediaFrame";
import { ProcessStepper } from "@/components/ProcessStepper";
import { TiltCard } from "@/components/TiltCard";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ProjectModalTrigger } from "@/components/ProjectModalTrigger";

export const metadata: Metadata = {
  title: "About",
  description:
    "How PW-Surge approaches discovery, scoping, design, development, testing and handover.",
};

export default function AboutPage() {
  return (
    <>
      <section className="band">
        <div className="container split-narrow-wide" style={{ alignItems: "center" }}>
          <div>
            <span className="section-label">About PW-Surge Technologies</span>
            <h1>Websites and software shaped around real work.</h1>
            <p className="lede">
              PW-Surge Technologies builds websites, business software and automations for growing
              businesses in India. We start with the problem and the people involved, then agree a
              practical scope.
            </p>
            <div className="btn-row">
              <ProjectModalTrigger className="btn">Discuss a project</ProjectModalTrigger>
              <Link className="btn btn-secondary" href="/solutions">
                Browse solutions
              </Link>
            </div>
          </div>
          <TiltCard maxTilt={5}>
            <MediaFrame asset={SITE_MEDIA.team} priority showCaption />
          </TiltCard>
        </div>
      </section>

      <section className="band band-surface">
        <div className="container dual-stage-grid">
          <RevealOnScroll>
            <span className="section-label">Our approach</span>
            <h2>Who we serve</h2>
            <p className="muted" style={{ marginBottom: 28 }}>
              Owners and operations managers of small and growing businesses in Maharashtra and the
              wider Indian market who need a clearer digital workflow.
            </p>
            <h2>How clients participate</h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              Clients provide factual content, operational rules, people and approvals. They review
              working routes and decide when the agreed scope is ready for handover.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <span className="section-label">Proposed process</span>
            <h2>From discovery to handover</h2>
            <p className="muted" style={{ marginBottom: 20 }}>
              Select each stage below to review deliverables and client inputs.
            </p>
            <ProcessStepper />
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
