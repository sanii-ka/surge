"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { catalogue } from "@/lib/catalogue";
import { GROUP_MEDIA, SITE_MEDIA } from "@/lib/media";
import { ArrowRightIcon } from "@/components/Icons";
import { TiltCard } from "@/components/TiltCard";

const TABS = [
  "Featured",
  "Websites & commerce",
  "Business software",
  "Industry software",
  "Automation",
  "Real estate",
] as const;

export function OfferingExplorer() {
  const [selected, setSelected] = useState<(typeof TABS)[number]>("Featured");

  const items = useMemo(() => {
    if (selected === "Featured") {
      return catalogue.filter((o) => o.featuredOrder <= 6);
    }
    return catalogue.filter((o) => o.group === selected);
  }, [selected]);

  const media =
    selected === "Featured" ? SITE_MEDIA.hero : GROUP_MEDIA[selected] ?? SITE_MEDIA.hero;

  return (
    <div className="explorer">
      <div className="explorer-tabs" role="tablist" aria-label="Filter catalogue by group">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={selected === tab}
            className={selected === tab ? "explorer-tab is-active" : "explorer-tab"}
            onClick={() => setSelected(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div key={selected} className="explorer-grid panel-animate">
        <div className="explorer-media">
          <TiltCard maxTilt={5}>
            <div className="media-viewport">
              <Image
                src={media.src}
                alt={media.alt}
                fill
                sizes="(max-width: 960px) 100vw, 440px"
                className="media-img"
              />
            </div>
          </TiltCard>
          {media.caption && <p className="media-caption">{media.caption}</p>}
          <Link className="btn btn-secondary btn-compact" href="/solutions">
            Browse all 12 solutions
          </Link>
        </div>

        <div className="explorer-cards" role="tabpanel">
          {items.map((o) => (
            <Link className="explorer-row" href={`/solutions/${o.slug}`} key={o.id}>
              <div className="explorer-row-main">
                <div className="directory-item-meta">
                  <span className="meta-label meta-label-brand">{o.group}</span>
                  <span className="meta-label">{o.type}</span>
                </div>
                <h3>{o.title}</h3>
                <p>{o.summary}</p>
              </div>
              <span className="explorer-row-arrow">
                <ArrowRightIcon size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
