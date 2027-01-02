import type { Metadata } from "next";
import { TrackingPreferences } from "@/components/TrackingPreferences";

export const metadata: Metadata = {
  title: "Tracking preferences",
  description: "Choose whether PW-Surge Technologies may use optional first-party analytics.",
  robots: { index: false, follow: false },
};

export default function TrackingPreferencesPage() {
  return (
    <section className="band">
      <div className="container">
        <span className="section-label">Privacy choices</span>
        <h1>Tracking preferences</h1>
        <p className="lede">
          Optional analytics are off by default. They help measure general website usage and are
          completely separate from submitting an enquiry.
        </p>
        <TrackingPreferences />
      </div>
    </section>
  );
}
