import type { Metadata } from "next";
import Link from "next/link";
import { Bungee } from "next/font/google";
import { GAMES_URL, ULTIMATE_IMPOSTER } from "@/lib/games";
import "./games.css";

/*
 * Layout for games.adsofstupid.com (see middleware.ts). Links here are
 * written for the games host, so "/" is the games home.
 * Locally: http://games.localhost:3000
 */

const bungee = Bungee({ subsets: ["latin"], weight: "400", variable: "--font-bungee", display: "swap" });

const title = "Ads of Stupid Games: free party games for friends";
const description =
  "Party games by Ads of Stupid. Play Ultimate Imposter, the secret-word party game for 3–20 friends on one phone or Wi-Fi.";

export const metadata: Metadata = {
  metadataBase: new URL(GAMES_URL),
  // absolute: skip the agency site's "%s | Ads of Stupid" template.
  title: { absolute: title, template: "%s · Ads of Stupid Games" },
  description,
  keywords: ["party games", "imposter game", "word game", "games for friends", "pass and play", "ads of stupid games"],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: GAMES_URL,
    siteName: "Ads of Stupid Games",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/games/ultimate-imposter/og.jpg", width: 1024, height: 500, alt: "Ultimate Imposter party game" }]
  },
  twitter: { card: "summary_large_image", title, description, images: ["/games/ultimate-imposter/og.jpg"] }
};

export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`gx ${bungee.variable}`}>
      <header className="gx-wrap gx-head">
        <Link href="/" className="gx-brand">
          <img src="/logo-mark.webp" alt="Ads of Stupid logo" width={34} height={34} />
          <b>Ads of Stupid</b>
          <span className="gx-pill">GAMES</span>
        </Link>
        <nav aria-label="Games">
          <Link href={`/${ULTIMATE_IMPOSTER.slug}`}>Ultimate Imposter</Link>
          <Link href="/#more-games">More games</Link>
        </nav>
      </header>

      {children}

      <footer className="gx-foot">
        <div className="gx-wrap">
          <span>© {new Date().getFullYear()} Ads of Stupid</span>
          <nav aria-label="Footer">
            <Link href={`/${ULTIMATE_IMPOSTER.slug}/privacy`}>Privacy policy</Link>
            <Link href={`/${ULTIMATE_IMPOSTER.slug}/terms`}>Terms of use</Link>
            <a href="mailto:hello@adsofstupid.com">hello@adsofstupid.com</a>
            <a href="https://www.adsofstupid.com">adsofstupid.com</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
