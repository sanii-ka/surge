import type { Metadata } from "next";
import { TrackingPreferences } from "@/components/TrackingPreferences";

export const metadata: Metadata = {
  title: "Tracking preferences",
  description: "Choose whether PW-Surge Technologies may use optional first-party analytics.",
  robots: { index: false, follow: false },
};

export default function TrackingPreferencesPage(){
  return <div className="container section"><span className="eyebrow">Privacy choices</span><h1>Tracking preferences</h1><p>Optional analytics are off by default. They help us understand general website use but are separate from your enquiry.</p><TrackingPreferences /></div>;
}
