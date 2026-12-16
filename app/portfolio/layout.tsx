import type { Metadata } from "next";
import { PERSON, PORTFOLIO_URL } from "@/lib/portfolio";
import "./portfolio.css";

/*
 * Layout for portfolio.adsofstupid.com (see middleware.ts). Links here are
 * written for the portfolio host, so "/" is the portfolio home.
 * Locally: http://portfolio.localhost:3000
 */

const title = `${PERSON.name}: digital marketing specialist, Pune`;
const description =
  "Portfolio of Tharun Duggireddy: 3+ years in paid ads, SEO and lead generation for financial services, B2B IT and D2C brands. Career, results, skills, campaign work and the marketing platform he built.";

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_URL),
  // absolute: skip the agency site's "%s | Ads of Stupid" template.
  title: { absolute: title },
  description,
  keywords: [
    "Tharun Duggireddy",
    "digital marketing specialist Pune",
    "performance marketer portfolio",
    "Meta ads specialist",
    "SEO specialist Pune",
    "lead generation marketer"
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: PORTFOLIO_URL,
    siteName: `${PERSON.name} · Portfolio`,
    type: "profile",
    locale: "en_IN",
    images: [{ url: "/portfolio/og.jpg", width: 1200, height: 630, alt: `${PERSON.name}, digital marketing specialist` }]
  },
  twitter: { card: "summary_large_image", title, description, images: ["/portfolio/og.jpg"] }
};

const NAV = [
  { href: "#journey", label: "Journey" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#platform", label: "Platform" },
  { href: "#ai", label: "Claude Code" }
];

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pf">
      <a href="#main" className="pf-skip">Skip to content</a>
      <header className="pf-wrap pf-head">
        <a href="/" className="pf-brand">
          <span className="pf-mono" aria-hidden="true">TD</span>
          <b>{PERSON.name}</b>
        </a>
        <nav aria-label="Sections" className="pf-nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <a href={PERSON.resume} className="pf-btn pf-btn-dark pf-btn-sm" download>
          Resume (PDF)
        </a>
      </header>

      {children}

      <footer className="pf-foot">
        <div className="pf-wrap pf-foot-row">
          <span>© {new Date().getFullYear()} {PERSON.name} · {PERSON.location}</span>
          <nav aria-label="Footer">
            <a href={`mailto:${PERSON.email}`}>Email</a>
            <a href={PERSON.linkedin} rel="noopener">LinkedIn</a>
            <a href="https://www.adsofstupid.com">Ads of Stupid</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
