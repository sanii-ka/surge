export type MediaAsset = {
  src: string;
  alt: string;
  caption?: string;
};

export const SITE_MEDIA: Record<
  "hero" | "resto" | "retail" | "hospitality" | "realestate" | "team",
  MediaAsset
> = {
  hero: {
    src: "/images/hero-operations.jpg",
    alt: "Modern Indian business workspace desk with laptop, slate notebook and brass pen in natural daylight",
    caption: "Practical digital systems planned around everyday operations.",
  },
  resto: {
    src: "/images/resto-kitchen.jpg",
    alt: "Tidy café counter and stainless steel kitchen pass in soft morning light",
  },
  retail: {
    src: "/images/retail-inventory.jpg",
    alt: "Organised retail stockroom shelves with neatly stacked plain cartons",
    caption: "Clear stock counts, sales deductions and replenishment awareness.",
  },
  hospitality: {
    src: "/images/hotel-clinic-desk.jpg",
    alt: "Contemporary reception desk built from warm stone and light oak in soft daylight",
    caption: "Calm front-desk coordination for guest stays and clinic appointments.",
  },
  realestate: {
    src: "/images/realestate-site.jpg",
    alt: "Architectural scale model of residential land plots beside tracing paper on a wooden table",
    caption: "Conceptual plot layouts and structured site-visit follow-up.",
  },
  team: {
    src: "/images/team-workflow.jpg",
    alt: "Two operations planners reviewing a printed workflow diagram and laptop beside a sunlit window",
    caption: "Discovery and workflow review before development begins.",
  },
};

export const GROUP_MEDIA: Record<string, MediaAsset> = {
  "Websites & commerce": SITE_MEDIA.hero,
  "Business software": SITE_MEDIA.retail,
  "Industry software": SITE_MEDIA.resto,
  Automation: SITE_MEDIA.team,
  "Real estate": SITE_MEDIA.realestate,
};

export const OFFERING_MEDIA: Record<string, MediaAsset> = {
  "01": SITE_MEDIA.hero,
  "02": SITE_MEDIA.retail,
  "03": SITE_MEDIA.retail,
  "04": SITE_MEDIA.team,
  "05": SITE_MEDIA.team,
  "06": SITE_MEDIA.resto,
  "07": SITE_MEDIA.hospitality,
  "08": SITE_MEDIA.team,
  "09": SITE_MEDIA.team,
  "10": SITE_MEDIA.hospitality,
  "11": SITE_MEDIA.realestate,
  "12": SITE_MEDIA.realestate,
};
