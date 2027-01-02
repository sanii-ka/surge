import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information for the PW-Surge public website.",
};

export default function PrivacyPage() {
  return (
    <section className="band">
      <div className="container prose">
        <span className="section-label">Privacy</span>
        <h1>Privacy information</h1>
        <p>
          Enquiries are stored in PostgreSQL so the owner can review and respond. Contact details
          are used only for the request and, if separately permitted, optional updates.
        </p>
        <h2>Tracking</h2>
        <p>
          Optional first-party analytics are disabled by default. You can{" "}
          <Link href="/tracking-preferences" className="inline-link">
            change tracking preferences
          </Link>{" "}
          at any time. Analytics excludes names, phone numbers, email addresses and message
          contents.
        </p>
        <h2>Retention and owner decisions</h2>
        <ul className="clean-list">
          <li>Confirm the privacy controller and public contact address.</li>
          <li>Confirm retention and deletion periods.</li>
          <li>Document approved email and hosting providers.</li>
          <li>Configure notification delivery and restoration procedures before launch.</li>
        </ul>
      </div>
    </section>
  );
}
