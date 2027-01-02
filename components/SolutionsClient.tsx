"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { catalogue } from "@/lib/catalogue";
import { OFFERING_MEDIA, SITE_MEDIA } from "@/lib/media";
import { ArrowRightIcon } from "@/components/Icons";
import { TiltCard } from "@/components/TiltCard";

const SYNONYMS: Record<string, string[]> = {
  "01": ["website", "brochure", "service site", "company website"],
  "02": ["shop stock", "inventory", "stock", "warehouse", "godown"],
  "03": ["online store", "shop online", "checkout", "payments", "web store"],
  "04": ["purchase order", "vendor", "quote", "quotation", "po", "buying"],
  "05": ["leads", "sales", "follow up", "follow-up", "pipeline", "callbacks"],
  "06": ["qr menu", "table order", "kitchen", "kot", "restaurant", "cafe", "menu"],
  "07": ["room booking", "lodge", "guest", "check-in", "hotel", "rooms"],
  "08": ["automate", "spreadsheet", "sheets", "forms", "approvals", "workflow"],
  "09": ["whatsapp", "bot", "chat", "reminders", "auto reply"],
  "10": ["clinic", "doctor", "patient", "booking", "queue", "appointments"],
  "11": ["property", "real estate", "site visit", "builder", "broker"],
  "12": ["plot layout", "3d", "layout", "site plan", "visualisation", "visualization"],
};

export function SolutionsClient({
  initialQuery = "",
  initialGroup = "",
  initialType = "",
}: {
  initialQuery?: string;
  initialGroup?: string;
  initialType?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [group, setGroup] = useState(initialGroup);
  const [type, setType] = useState(initialType);

  const groups = useMemo(() => [...new Set(catalogue.map((o) => o.group))], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogue.filter((o) => {
      const terms = [
        o.title,
        o.summary,
        o.group,
        o.type,
        ...o.industries,
        ...o.goals,
        ...(SYNONYMS[o.id] ?? []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesQuery = !q || terms.includes(q);
      const matchesGroup = !group || o.group === group;
      const matchesType = !type || o.type === type;
      return matchesQuery && matchesGroup && matchesType;
    });
  }, [query, group, type]);

  const hasFilters = Boolean(query || group || type);

  function reset() {
    setQuery("");
    setGroup("");
    setType("");
  }

  return (
    <section className="band">
      <div className="container">
        <div className="page-intro">
          <span className="section-label">Solutions catalogue</span>
          <h1>Find the workflow that fits.</h1>
          <p className="lede">
            Browse all 12 offerings by outcome, industry or search terms such as “shop stock”,
            “QR menu” or “plot layout”.
          </p>
        </div>

        <div className="filter-bar">
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="solution-search">Search</label>
            <input
              id="solution-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try shop stock, QR menu or plot layout"
            />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="solution-group">Browse group</label>
            <select
              id="solution-group"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
            >
              <option value="">All groups</option>
              {groups.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="solution-type">Offering type</label>
            <select
              id="solution-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="">All types</option>
              <option value="Services">Services</option>
              <option value="Products">Products</option>
              <option value="Automation">Automation</option>
            </select>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={!hasFilters}
            onClick={reset}
          >
            Reset
          </button>
        </div>

        <p className="filter-count num" aria-live="polite">
          Showing {filtered.length} of {catalogue.length} solutions
        </p>

        {filtered.length > 0 ? (
          <div className="solution-visual-grid">
            {filtered.map((o) => {
              const asset = OFFERING_MEDIA[o.id] ?? SITE_MEDIA.hero;
              return (
                <TiltCard key={o.id} maxTilt={4} className="solution-tile-wrap">
                  <Link className="solution-tile" href={`/solutions/${o.slug}`}>
                    <div className="solution-tile-media">
                      <Image
                        src={asset.src}
                        alt={asset.alt}
                        fill
                        sizes="(max-width: 760px) 100vw, 50vw"
                        className="media-img"
                      />
                    </div>
                    <div className="solution-tile-body">
                      <div className="directory-item-meta">
                        <span className="meta-label meta-label-brand">{o.group}</span>
                        <span className="meta-label">{o.type}</span>
                        <span className="muted text-small num">{o.id}</span>
                      </div>
                      <h2>{o.title}</h2>
                      <p>{o.summary}</p>
                      <span className="ruled-action">
                        <span>Explore workflow</span>
                        <ArrowRightIcon size={14} />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              );
            })}
          </div>
        ) : (
          <div className="notice">
            <h2 style={{ fontSize: "1.1rem", marginBottom: 6 }}>No exact match</h2>
            <p style={{ marginBottom: 14 }}>
              Try “shop stock”, “online store”, “QR menu”, “room booking” or “plot layout”, or
              reset your filters.
            </p>
            <button type="button" className="btn btn-secondary btn-compact" onClick={reset}>
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
