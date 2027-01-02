import Link from "next/link";
import Image from "next/image";
import { HeroStage } from "@/components/HeroStage";
import { OfferingExplorer } from "@/components/OfferingExplorer";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ScrollParallax } from "@/components/ScrollParallax";
import { PopCard } from "@/components/PopCard";
import { TiltCard } from "@/components/TiltCard";
import { Finder } from "@/components/Finder";
import { ProjectModalTrigger } from "@/components/ProjectModalTrigger";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/Icons";
import { SITE_MEDIA } from "@/lib/media";

const PILLARS = [
  {
    index: "01",
    title: "Websites & commerce",
    href: "/solutions?group=Websites%20%26%20commerce",
    media: SITE_MEDIA.hero,
    wide: true,
  },
  {
    index: "02",
    title: "Business & industry software",
    href: "/solutions?group=Business%20software",
    media: SITE_MEDIA.retail,
    wide: false,
  },
  {
    index: "03",
    title: "Workflow automation",
    href: "/solutions?group=Automation",
    media: SITE_MEDIA.team,
    wide: false,
  },
];

const HOME_FAQS: [string, string][] = [
  [
    "Do I need a complete specification before reaching out?",
    "No. Start with the problem, the people involved and the outcome you need. We work out the proposed scope together.",
  ],
  [
    "Is every offering on this website a finished application?",
    "No. This site describes proposed scope alongside small, clearly labelled sample workflows. Each project is scoped around how your team actually operates.",
  ],
  [
    "How do we discuss pricing and timelines?",
    "Rates are not published because cost depends on workflows, integrations, catalogue size and inputs. Contact us to review the drivers for your scope.",
  ],
];

export default function Home() {
  return (
    <div className="home-snap-root">
      {/* 1. Hero + 2. Push-up Business Outcome Sheet */}
      <HeroStage>
        {/* 2. What Are You Trying to Do? — Start from the Business Outcome */}
        <section className="outcome-section snap-section" id="business-outcome">
          <div className="container">
            <div className="outcome-handle" aria-hidden="true" />
            <div className="section-head">
              <div>
                <span className="section-label">What Are You Trying to Do?</span>
                <h2>Start from the Business Outcome.</h2>
              </div>
              <Link href="/solutions" className="btn-link">
                <span>View all 12 solutions</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>

            <div className="pillar-bento">
              {PILLARS.map((item, idx) => (
                <RevealOnScroll
                  key={item.index}
                  delayMs={idx * 70}
                  className={item.wide ? "pillar-slot-wide" : "pillar-slot"}
                >
                  <TiltCard maxTilt={5} className="pillar-tilt">
                    <Link href={item.href} className="pillar-card">
                      <Image
                        src={item.media.src}
                        alt={item.media.alt}
                        fill
                        sizes={
                          item.wide
                            ? "(max-width: 960px) 100vw, 58vw"
                            : "(max-width: 960px) 100vw, 40vw"
                        }
                        className="pillar-img"
                      />
                      <div className="pillar-scrim" aria-hidden="true" />
                      <div className="pillar-content">
                        <span className="pillar-index num">{item.index}</span>
                        <h3>{item.title}</h3>
                        <span className="pillar-cta">
                          <span>Browse offerings</span>
                          <ArrowRightIcon size={14} />
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      </HeroStage>

      {/* 3. Catalog — Choose the Outcome, Then the Right Flow */}
      <section className="catalog-section snap-section" id="catalog">
        <div className="container">
          <RevealOnScroll>
            <div className="section-head">
              <div>
                <span className="section-label">Catalog</span>
                <h2>Choose the Outcome, Then the Right Flow.</h2>
              </div>
            </div>
            <OfferingExplorer />
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. Featured Workflow — floating rounded dark card that pops up and stays */}
      <section className="featured-workflow-outer snap-section" id="featured-workflow">
        <div className="container">
          <PopCard className="featured-workflow-card band-dark">
            <div className="spotlight-grid">
              <div>
                <span className="section-label section-label-light">Featured Workflow</span>
                <h2>From a table scan to a kitchen ticket.</h2>
                <p className="spotlight-lede">
                  A guest identifies the table, submits an order and kitchen staff track preparation
                  status without chasing paper slips. Billing and day close stay separate
                  operational steps.
                </p>
                <ol className="process-list">
                  <li className="process-item">
                    Guest scans the table QR code and identifies the table.
                  </li>
                  <li className="process-item">Items are selected and submitted as an order.</li>
                  <li className="process-item">
                    Kitchen receives the ticket and marks preparation progress.
                  </li>
                  <li className="process-item">
                    Staff serve the table, issue the bill and close the day.
                  </li>
                </ol>
                <div className="btn-row" style={{ marginTop: 28 }}>
                  <Link className="btn btn-light" href="/solutions/resto-order">
                    <span>Explore Resto Order</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                  <Link className="btn btn-dark-ghost" href="/guides">
                    Read QR ordering guide
                  </Link>
                </div>
              </div>

              <ScrollParallax speed={22}>
                <TiltCard maxTilt={5}>
                  <figure className="spotlight-figure">
                    <div className="media-viewport">
                      <Image
                        src={SITE_MEDIA.resto.src}
                        alt={SITE_MEDIA.resto.alt}
                        fill
                        sizes="(max-width: 960px) 100vw, 500px"
                        className="media-img"
                      />
                    </div>
                  </figure>
                </TiltCard>
              </ScrollParallax>
            </div>
          </PopCard>
        </div>
      </section>

      {/* Match your workflow */}
      <section className="how-stage-band snap-section" id="how-it-starts">
        <div className="container" style={{ maxWidth: 780 }}>
          <RevealOnScroll>
            <div className="dual-stage-head">
              <h2>Match your workflow in three steps.</h2>
            </div>
            <Finder />
          </RevealOnScroll>
        </div>
      </section>

      {/* 7. Buyer Questions — Editorial Split Q&A */}
      <section className="faq-band-redesign snap-section" id="buyer-questions">
        <div className="container faq-redesign-grid">
          <RevealOnScroll direction="left">
            <span className="section-label">Buyer Questions</span>
            <h2 className="faq-redesign-title">Straight answers before you commit.</h2>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delayMs={60}>
            <div className="faq-card-list">
              {HOME_FAQS.map(([q, a], idx) => (
                <details className="faq-card-item" key={q} open={idx === 0}>
                  <summary className="faq-card-summary">
                    <span className="faq-card-num num">0{idx + 1}</span>
                    <span className="faq-card-q">{q}</span>
                    <span className="faq-card-icon" aria-hidden="true">
                      <ChevronDownIcon size={16} />
                    </span>
                  </summary>
                  <p className="faq-card-answer">{a}</p>
                </details>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 8. Next Step — Rounded Dark Call-to-Action Card */}
      <section className="next-step-band snap-section" id="next-step">
        <div className="container">
          <RevealOnScroll>
            <div className="next-step-card">
              <Image
                src={SITE_MEDIA.hero.src}
                alt=""
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="next-step-bg-img"
              />
              <div className="next-step-scrim" aria-hidden="true" />
              <div className="next-step-content">
                <div className="next-step-text">
                  <span className="hero-eyebrow">Next Step</span>
                  <h2>Have a workflow in mind?</h2>
                  <p className="next-step-copy">
                    Share what is slowing your team down. We will help outline a practical scope and
                    clear cost drivers — no obligation and no published guesswork rates.
                  </p>
                  <p className="next-step-tagline">
                    PW-Surge Technologies — Building Tomorrow’s Digital Businesses.
                  </p>
                </div>
                <div className="next-step-actions">
                  <ProjectModalTrigger className="btn btn-lg btn-hero-primary">
                    <span>Discuss a project</span>
                    <ArrowRightIcon size={16} />
                  </ProjectModalTrigger>
                  <Link href="/tools" className="btn btn-lg btn-hero-secondary">
                    Compare offerings
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 9. Footer is rendered globally right below <main> */}
    </div>
  );
}
