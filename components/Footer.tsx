import Link from "next/link";
import { BrandMark, InstagramIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { ProjectModalTrigger } from "@/components/ProjectModalTrigger";

const DIRECTORY_LINKS = [
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Tools", href: "/tools" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
];

const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Tracking preferences", href: "/tracking-preferences" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link href="/" className="footer-brand">
              <BrandMark />
              <span>PW-Surge Technologies</span>
            </Link>
            <p className="footer-tagline">
              Building Tomorrow’s Digital Businesses. Websites, software and workflow automation
              for growing businesses in India.
            </p>
            <div className="footer-socials" aria-label="Social and contact links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={18} />
              </a>
              <ProjectModalTrigger
                className="footer-social-btn"
                ariaLabel="Send an email enquiry"
              >
                <MailIcon size={18} />
              </ProjectModalTrigger>
            </div>
          </div>

          <div>
            <p className="footer-heading">Explore</p>
            <ul className="footer-links">
              {DIRECTORY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-heading">Policies</p>
            <ul className="footer-links">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PW-Surge Technologies</span>
          <span className="footer-bottom-note">Maharashtra &amp; across India</span>
        </div>
      </div>
    </footer>
  );
}
