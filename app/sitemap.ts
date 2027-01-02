import type { MetadataRoute } from "next";
import { catalogue } from "@/lib/catalogue";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://pw-surge.example";
  const routes = [
    "",
    "/solutions",
    "/industries",
    "/about",
    "/tools",
    "/guides",
    "/find-my-solution",
    "/privacy",
    "/terms",
  ];
  return [
    ...routes.map((path) => ({ url: `${base}${path}`, lastModified: new Date() })),
    ...catalogue.map((o) => ({
      url: `${base}/solutions/${o.slug}`,
      lastModified: o.publicationDate,
    })),
  ];
}
