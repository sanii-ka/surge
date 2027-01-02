import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Public website terms for PW-Surge Technologies.",
};

export default function TermsPage() {
  return (
    <section className="band">
      <div className="container prose">
        <span className="section-label">Terms</span>
        <h1>Website terms</h1>
        <p>
          Website content describes proposed services and software scope. Demonstrations are
          samples and do not constitute a live system, confirmed booking or guarantee.
        </p>
        <h2>Scope and agreement</h2>
        <p>
          Final requirements, timelines, rates and support options must be agreed separately and in
          writing.
        </p>
        <h2>Owner decisions before launch</h2>
        <ul className="clean-list">
          <li>Confirm governing law and dispute process.</li>
          <li>Confirm warranty and limitation language with qualified review.</li>
          <li>Confirm which third-party providers are used.</li>
        </ul>
      </div>
    </section>
  );
}
