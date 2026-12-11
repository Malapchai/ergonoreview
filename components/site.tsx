"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE_TAGLINE } from "@/lib/site";

export function Wordmark() {
  return (
    <Link className="er-wordmark" href="/" aria-label="ErgonoReview home">
      Ergono<span>Review</span>
    </Link>
  );
}

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="er-header">
      <a className="er-skip" href="#main">
        Skip to content
      </a>
      <div className="er-header-inner">
        <Wordmark />
        <nav className="er-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href || path.startsWith(n.href + "/") ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <details className="er-mobile-nav">
          <summary className="er-btn er-btn-secondary er-btn-sm">Menu</summary>
          <nav aria-label="Main (mobile)">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

const COLS: { title: string; links: [string, string][] }[] = [
  { title: "Reviews", links: [["Sihoo M57", "/reviews/sihoo-m57"], ["Branch Ergonomic Chair", "/reviews/branch-ergonomic-chair"], ["All chairs", "/chairs"]] },
  { title: "Compare & guides", links: [["Branch vs Sihoo M57", "/compare/branch-ergonomic-chair-vs-sihoo-m57"], ["Best home-office chairs", "/guides/best-ergonomic-chairs-for-home-office"]] },
  { title: "About", links: [["How we test", "/how-we-test"], ["About us", "/about"], ["Affiliate disclosure", "/disclosure"]] },
];

export function SiteFooter() {
  return (
    <footer className="er-footer">
      <div className="er-footer-inner">
        <div>
          <Wordmark />
          <p style={{ maxWidth: "36ch" }}>{SITE_TAGLINE}</p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="er-footer-legal">
          © 2026 ErgonoReview. As an affiliate we may earn from qualifying purchases. Content is for general
          information and is not medical advice.
        </p>
      </div>
    </footer>
  );
}
