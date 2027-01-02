import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogue } from "@/lib/catalogue";
import { OFFERING_MEDIA, SITE_MEDIA } from "@/lib/media";
import { SolutionDemo } from "@/components/SolutionDemo";
import { MediaFrame } from "@/components/MediaFrame";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { TiltCard } from "@/components/TiltCard";
import { ProjectModalTrigger } from "@/components/ProjectModalTrigger";
import { ChevronDownIcon } from "@/components/Icons";

export function generateStaticParams() {
  return catalogue.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const o = catalogue.find((x) => x.slug === slug);
  if (!o) return {};
  return {
    title: o.title,
    description: o.summary,
    alternates: { canonical: `/solutions/${o.slug}` },
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const o = catalogue.find((x) => x.slug === slug);
  if (!o) notFound();

  const related = catalogue.filter((x) => o.related.includes(x.id));
  const primaryRequest =
    o.type === "Services" ? "Discuss a project" : "Request a demo";
  const media = OFFERING_MEDIA[o.id] ?? SITE_MEDIA.hero;

  return (
    <>
      <nav aria-label="Breadcrumb" className="container breadcrumbs">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/solutions">Solutions</Link>
          </li>
          <li aria-current="page">{o.title}</li>
        </ol>
      </nav>

      <section className="hero">
        <div className="container landing-hero-grid">
          <div>
            <span className="section-label">
              {o.group} · {o.type}
            </span>
            <h1>{o.title}</h1>
            <div className="notice-answer">
              <p style={{ margin: 0 }}>{o.answer}</p>
            </div>
            <div className="btn-row">
              <ProjectModalTrigger
                className="btn"
                solution={o.slug}
                request={primaryRequest}
              >
                {primaryRequest}
              </ProjectModalTrigger>
              <Link className="btn btn-secondary" href="/find-my-solution">
                Find my solution
              </Link>
            </div>
          </div>
          <TiltCard maxTilt={4}>
            <SolutionDemo o={o} />
          </TiltCard>
        </div>
      </section>

      <section className="band band-surface">
        <div className="container dual-stage-grid">
          <RevealOnScroll>
            <div className="split-media-top">
              <TiltCard maxTilt={5}>
                <MediaFrame asset={media} showCaption />
              </TiltCard>
            </div>
            <span className="section-label">Who it fits</span>
            <h2>{o.fits}</h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              {o.problem}
            </p>
          </RevealOnScroll>
          <RevealOnScroll delayMs={80}>
            <span className="section-label">Realistic example</span>
            <h2>How the workflow runs</h2>
            <ol className="process-list">
              {o.steps.map((step) => (
                <li className="process-item" key={step}>
                  {step}
                </li>
              ))}
            </ol>
          </RevealOnScroll>
        </div>
      </section>

      <section className="band">
        <div className="container spec-grid">
          <div className="spec-block">
            <h2>Proposed scope</h2>
            <ul className="clean-list">
              {o.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="spec-block">
            <h2>What you provide</h2>
            <ul className="clean-list">
              {o.needs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="spec-block">
            <h2>Cost drivers</h2>
            <ul className="clean-list">
              {o.costDrivers.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="spec-block">
            <h2>Limitations</h2>
            <ul className="clean-list">
              {o.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band band-surface">
        <div className="container faq-stage-grid">
          <div>
            <h2>Useful questions</h2>
            <div className="faq-list">
              {o.faqs.map(([q, a]) => (
                <details className="faq-item" key={q}>
                  <summary className="faq-summary">
                    <span>{q}</span>
                    <ChevronDownIcon />
                  </summary>
                  <p className="faq-answer">{a}</p>
                </details>
              ))}
            </div>
          </div>
          <TiltCard maxTilt={4}>
            <aside className="faq-aside">
              <span className="section-label">Scope this offering</span>
              <h3>Ready to discuss {o.title}?</h3>
              <p>
                Rates are not published; final scope, inputs and timelines are agreed before
                delivery.
              </p>
              <div className="btn-col">
                <ProjectModalTrigger className="btn" solution={o.slug}>
                  Discuss {o.title}
                </ProjectModalTrigger>
                <Link href="/tools" className="btn btn-secondary">
                  Compare offerings
                </Link>
              </div>
            </aside>
          </TiltCard>
        </div>
      </section>

      {related.length > 0 && (
        <section className="band">
          <div className="container">
            <h2>Related solutions</h2>
            <div className="related-list">
              {related.map((r) => (
                <TiltCard key={r.id} maxTilt={4}>
                  <Link className="related-link" href={`/solutions/${r.slug}`}>
                    <span className="meta-label">{r.type}</span>
                    <h3>{r.title}</h3>
                    <p className="muted text-small" style={{ margin: 0 }}>
                      {r.summary}
                    </p>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
