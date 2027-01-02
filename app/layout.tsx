import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AnalyticsClient } from "@/components/AnalyticsClient";
import { ProjectModalProvider } from "@/components/ProjectModalProvider";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://pw-surge.example"),
  title: { default: "PW-Surge Technologies", template: "%s | PW-Surge Technologies" },
  description:
    "Websites, business software and automations built around how growing Indian businesses work.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ProjectModalProvider>
          <a className="skip-link" href="#main">
            Skip to main content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ProjectModalProvider>
        <AnalyticsClient />
      </body>
    </html>
  );
}
