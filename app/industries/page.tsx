import type { Metadata } from "next";
import { catalogue } from "@/lib/catalogue";
import { SITE_MEDIA } from "@/lib/media";
import { IndustryRotator, type IndustrySlide } from "@/components/IndustryRotator";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore practical website, software and automation scenarios for Indian growing businesses.",
};

const INDUSTRY_CONFIG = [
  {
    index: "01",
    title: "Retail",
    summary:
      "Track stock movements, sell online and follow up with buyers without manual spreadsheets.",
    ids: ["02", "03", "05"],
    media: SITE_MEDIA.retail,
  },
  {
    index: "02",
    title: "Restaurants & cafés",
    summary:
      "Connect table orders directly to kitchen preparation, service status and separate billing.",
    ids: ["06", "02"],
    media: SITE_MEDIA.resto,
  },
  {
    index: "03",
    title: "Hotels & lodges",
    summary:
      "Manage room availability, reservations, guest stays, housekeeping and routine replies.",
    ids: ["07", "09"],
    media: SITE_MEDIA.hospitality,
  },
  {
    index: "04",
    title: "Clinics",
    summary:
      "Centralise appointment slots, confirmations, rescheduling, queues and opted-in reminders.",
    ids: ["10", "09"],
    media: SITE_MEDIA.hospitality,
  },
  {
    index: "05",
    title: "Real estate",
    summary:
      "Qualify project enquiries, schedule site visits and present conceptual 3D plot layouts.",
    ids: ["11", "12"],
    media: SITE_MEDIA.realestate,
  },
  {
    index: "06",
    title: "General operations",
    summary:
      "Make service enquiries, purchase approvals and repetitive internal workflows clearly visible.",
    ids: ["01", "04", "05", "08"],
    media: SITE_MEDIA.team,
  },
];

export default function IndustriesPage() {
  const slides: IndustrySlide[] = INDUSTRY_CONFIG.map((group) => ({
    index: group.index,
    title: group.title,
    summary: group.summary,
    imageSrc: group.media.src,
    imageAlt: group.media.alt,
    offerings: group.ids
      .map((id) => catalogue.find((item) => item.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .map((o) => ({ id: o.id, title: o.title, slug: o.slug })),
  }));

  return (
    <section className="industries-cube-page">
      <div className="container">
        <IndustryRotator slides={slides} />
      </div>
    </section>
  );
}
