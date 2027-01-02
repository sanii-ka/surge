import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE_MEDIA } from "@/lib/media";
import { MediaFrame } from "@/components/MediaFrame";
import { ScrollSlide } from "@/components/ScrollSlide";
import { TiltCard } from "@/components/TiltCard";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Practical guides for choosing a business website or understanding restaurant QR ordering.",
};

export default function GuidesPage() {
  return (
    <>
      <section className="guides-hero">
        <div className="container">
          <div className="guides-hero-banner">
            <Image
              src={SITE_MEDIA.team.src}
              alt=""
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="guides-hero-img"
            />
            <div className="guides-hero-scrim" aria-hidden="true" />
            <div className="guides-hero-copy">
              <span className="hero-eyebrow">Practical guides</span>
              <h1>Decision guides for common business questions.</h1>
              <p className="guides-hero-lede">
                Plain-language notes to help you compare options before scoping a project.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-surface" style={{ overflowX: "clip" }}>
        <div className="container alternating-bands">
          <ScrollSlide from="left" distance={180}>
            <article className="alt-band">
              <div className="alt-band-media">
                <TiltCard maxTilt={5}>
                  <MediaFrame asset={SITE_MEDIA.hero} showCaption />
                </TiltCard>
              </div>
              <div className="alt-band-body prose">
                <span className="meta-label meta-label-brand">Guide 01 · Websites &amp; commerce</span>
                <h2 style={{ marginTop: 12 }}>Business website or online store?</h2>
                <p>
                  Use a business website when the decision begins with understanding your services
                  and making an enquiry. Use an online store when buyers should pick products from
                  a catalogue and place an order directly.
                </p>
                <h3>Decision checklist</h3>
                <ul className="clean-list">
                  <li>Do buyers need to pay online right now?</li>
                  <li>Do you maintain a defined product catalogue with prices and stock?</li>
                  <li>Do you have a repeatable delivery or fulfilment process?</li>
                </ul>
                <div className="btn-row" style={{ marginTop: 22 }}>
                  <Link className="btn-link" href="/solutions/business-websites">
                    <span>Explore business websites</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                  <Link className="btn-link" href="/solutions/ecommerce">
                    <span>Explore e-commerce</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </article>
          </ScrollSlide>

          <ScrollSlide from="right" distance={180}>
            <article className="alt-band alt-band-reverse">
              <div className="alt-band-media">
                <TiltCard maxTilt={5}>
                  <MediaFrame asset={SITE_MEDIA.resto} showCaption />
                </TiltCard>
              </div>
              <div className="alt-band-body prose">
                <span className="meta-label meta-label-brand">Guide 02 · Restaurants &amp; cafés</span>
                <h2 style={{ marginTop: 12 }}>
                  What happens after a customer scans a restaurant QR code?
                </h2>
                <p>
                  The table is identified from its unique QR code, the guest selects items and
                  submits an order. Kitchen staff receive a ticket, update preparation status,
                  serve the table and handle billing and day close separately.
                </p>
                <h3>Decision checklist</h3>
                <ul className="clean-list">
                  <li>Are all tables uniquely numbered and labelled?</li>
                  <li>Who receives and updates the kitchen ticket status?</li>
                  <li>How are order edits, cancellations and payment handled?</li>
                </ul>
                <div className="btn-row" style={{ marginTop: 22 }}>
                  <Link className="btn-link" href="/solutions/resto-order">
                    <span>Explore Resto Order</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </article>
          </ScrollSlide>
        </div>
      </section>
    </>
  );
}
