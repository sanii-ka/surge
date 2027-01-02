"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { catalogue } from "@/lib/catalogue";
import {
  ArrowRightIcon,
  BrandMark,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/Icons";
import { ProjectModalTrigger } from "@/components/ProjectModalTrigger";
import { ScrollProgress } from "@/components/ScrollProgress";

const NAV_LINKS = [
  { label: "Industries", href: "/industries" },
  { label: "Tools", href: "/tools" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  const isHome = path === "/";
  const onSolutions = path === "/solutions" || path.startsWith("/solutions/");
  const overHero = isHome && !scrolled && !solutionsOpen && !mobileOpen;

  const grouped = useMemo(() => {
    const groups = [...new Set(catalogue.map((o) => o.group))];
    return groups.map((group) => ({
      group,
      items: catalogue.filter((o) => o.group === group),
    }));
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSolutionsOpen(false);
  }, [path]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSolutionsOpen(false);
      }
    }
    function onClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const headerClass = [
    "site-header",
    "site-header-floating",
    overHero ? "header-over-hero" : "header-frosted",
  ].join(" ");

  return (
    <header className={headerClass} ref={headerRef}>
      <div className="header-inner-float header-grid">
        <Link href="/" aria-label="PW-Surge Technologies home" className="wordmark">
          <BrandMark />
          <span className="wordmark-text">
            PW-Surge<span className="wordmark-sub">Technologies</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <Link
            href="/"
            className={isHome ? "nav-item nav-item-active" : "nav-item"}
            aria-current={isHome ? "page" : undefined}
          >
            Home
          </Link>

          <button
            type="button"
            className={onSolutions ? "nav-item nav-item-active" : "nav-item"}
            aria-expanded={solutionsOpen}
            aria-haspopup="true"
            onClick={() => setSolutionsOpen((prev) => !prev)}
          >
            <span>Solutions</span>
            <ChevronDownIcon size={14} />
          </button>

          {NAV_LINKS.map(({ label, href }) => {
            const active = path === href || path.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={active ? "nav-item nav-item-active" : "nav-item"}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <ProjectModalTrigger
            className={
              overHero
                ? "btn btn-compact btn-hero-glass header-cta-desktop"
                : "btn btn-compact header-cta-desktop"
            }
            analyticsAction="nav-discuss"
            analyticsPlacement="header"
          >
            Discuss a project
          </ProjectModalTrigger>

          <button
            type="button"
            className="header-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {solutionsOpen && (
        <div className="mega-menu panel-animate" role="menu">
          <div className="header-inner-float">
            <div className="mega-menu-head">
              <div>
                <strong>Solutions catalogue</strong>
                <span className="muted text-small"> · 12 offerings across 5 groups</span>
              </div>
              <Link href="/solutions" className="btn-link" role="menuitem">
                <span>Browse all 12</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>
            <div className="mega-menu-grid">
              {grouped.map(({ group, items }) => (
                <div key={group} className="mega-group">
                  <Link
                    href={`/solutions?group=${encodeURIComponent(group)}`}
                    className="mega-group-title"
                    role="menuitem"
                  >
                    {group}
                  </Link>
                  <ul>
                    {items.map((o) => (
                      <li key={o.id}>
                        <Link href={`/solutions/${o.slug}`} role="menuitem">
                          {o.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav
          id="mobile-nav"
          className="mobile-drawer panel-animate"
          aria-label="Mobile navigation"
        >
          <div className="header-inner-float">
            <Link
              href="/"
              className={isHome ? "mobile-drawer-link is-active" : "mobile-drawer-link"}
              aria-current={isHome ? "page" : undefined}
            >
              Home
            </Link>

            <button
              type="button"
              className={
                onSolutions
                  ? "mobile-drawer-toggle is-active"
                  : "mobile-drawer-toggle"
              }
              aria-expanded={mobileSolutionsOpen}
              onClick={() => setMobileSolutionsOpen((prev) => !prev)}
            >
              <span>Solutions</span>
              <ChevronDownIcon size={16} />
            </button>

            {mobileSolutionsOpen && (
              <div className="mobile-solutions-panel">
                <Link href="/solutions" className="mobile-sublink-all">
                  <span>All 12 solutions</span>
                  <ArrowRightIcon size={14} />
                </Link>
                {grouped.map(({ group, items }) => (
                  <div key={group} className="mobile-sub-group">
                    <p className="mobile-sub-heading">{group}</p>
                    {items.map((o) => (
                      <Link
                        key={o.id}
                        href={`/solutions/${o.slug}`}
                        className="mobile-sublink"
                      >
                        {o.title}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {NAV_LINKS.map(({ label, href }) => {
              const active = path === href || path.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  className={active ? "mobile-drawer-link is-active" : "mobile-drawer-link"}
                  aria-current={active ? "page" : undefined}
                >
                  {label}
                </Link>
              );
            })}

            <ProjectModalTrigger
              className="btn mobile-drawer-cta"
              analyticsAction="nav-discuss"
              analyticsPlacement="header"
              onAfterClick={() => setMobileOpen(false)}
            >
              Discuss a project
            </ProjectModalTrigger>
          </div>
        </nav>
      )}

      <ScrollProgress />
    </header>
  );
}
