import type { Metadata } from "next";
import Link from "next/link";
import { GAMES_URL, ULTIMATE_IMPOSTER as g, playStoreUrl } from "@/lib/games";

// Copy comes from the game's store listing (Mafia Game/store/LISTING.md).

const title = "Ultimate Imposter: secret-word party game";
const description =
  "Everyone knows the secret word… except the imposter. Party game for 3–20 friends on one phone or Wi-Fi. Friends on iPhone play in the browser.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `/${g.slug}` },
  openGraph: {
    title,
    description,
    url: `${GAMES_URL}/${g.slug}`,
    images: [{ url: "/games/ultimate-imposter/og.jpg", width: 1024, height: 500, alt: "Ultimate Imposter party game" }]
  },
  twitter: { card: "summary_large_image", title, description, images: ["/games/ultimate-imposter/og.jpg"] }
};

const SHOTS = [
  ["01-home", "Ultimate Imposter home screen with Pass and Play and Play on Wi-Fi"],
  ["02-imposter", "Secret card showing the imposter role"],
  ["03-word", "Secret card showing the crew's secret word"],
  ["04-discuss", "Discussion timer while players give one-word clues"],
  ["05-vote", "Secret voting to catch the imposter"],
  ["06-setup", "Game setup with players, categories and difficulty"],
  ["07-characters", "Unlockable characters and ranks"],
  ["08-daily", "Daily loot with a 7-day streak"]
] as const;

const STEPS = [
  ["Scratch your card", "The crew sees the secret word. The imposter doesn't."],
  ["Give one clue", "Take turns saying one word linked to the secret. Not too obvious, the imposter is listening!"],
  ["Discuss and vote", "Talk it out, then vote for who you think is lying."],
  ["Catch them", "Catch the imposter and the crew wins… unless the imposter guesses the word!"]
] as const;

const FEATURES: [string, string][] = [
  ["Pass & Play:", "one phone, 3 to 20 players"],
  ["Play on Wi-Fi:", "host on your phone, friends join from theirs with a 4-letter room code. Works on the host's hotspot too, no internet needed"],
  ["660 words in 22 categories:", "Bollywood, Hollywood, Cricket, Festivals, Food, Animals, Places, Jobs, Sports, Countries and more"],
  ["Bonus packs", "like Spooky, Space, Fantasy, Music and Bollywood Stars"],
  ["Easy, Medium and Hard", "difficulty, with hints for the imposter on Easy"],
  ["Scratch cards,", "discussion timer and secret voting"],
  ["Win coins", "in Wi-Fi games, rank up from Rookie to Godfather and unlock 24 characters"],
  ["Daily loot", "with a 7-day streak"]
];

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M4.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4l.1.1 9.3-9.3v-.2L4.7 2.2l-.1.1Z" opacity=".9" />
      <path d="m17.1 15.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1-.1-.1Z" opacity=".75" />
      <path d="M17.2 15.5 14 12.3l-9.4 9.4c.3.4.9.4 1.6.1l11-6.3" opacity=".6" />
      <path d="M17.2 9.1 6.2 2.8c-.7-.4-1.2-.3-1.6.1l9.4 9.4 3.2-3.2Z" />
    </svg>
  );
}

export default function UltimateImposterPage() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Ultimate Imposter: Party Game",
    operatingSystem: "ANDROID",
    applicationCategory: "GameApplication",
    description,
    image: `${GAMES_URL}/games/ultimate-imposter/icon.webp`,
    url: `${GAMES_URL}/${g.slug}`,
    contentRating: "13+",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    publisher: { "@type": "Organization", name: "Ads of Stupid", url: "https://www.adsofstupid.com" },
    ...(g.onPlayStore ? { installUrl: playStoreUrl(g) } : {})
  };

  return (
    <main className="gx-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <section className="gx-hero gx-game-hero">
        <div>
          <div className="gx-game-id">
            <img src={g.icon} alt="Ultimate Imposter app icon" width={84} height={84} />
            <span>
              Party game · 3–20 players · 13+
              <br />
              by Ads of Stupid
            </span>
          </div>
          <h1>
            Ultimate <span className="pink">Imposter</span>
          </h1>
          <p className="gx-lead">
            Everyone knows the secret word… except the imposter. Can you catch them before they blend in?
          </p>
          <div className="gx-btns">
            {/* Plain <a>: /play is a static build, not a Next.js route. */}
            <a className="gx-btn primary" href={`/${g.slug}/play`}>
              ▶ Play now in your browser
            </a>
            {g.onPlayStore ? (
              <a className="gx-btn ghost" href={playStoreUrl(g)} target="_blank" rel="noopener">
                <PlayIcon /> Get it on Google Play
              </a>
            ) : (
              <span className="gx-btn soon" aria-disabled="true">
                <PlayIcon /> Android app coming soon
              </span>
            )}
          </div>
          <p className="gx-note">
            The browser version is Pass &amp; Play: one phone passed around the room. For Wi-Fi play with everyone on
            their own phone, bonus packs and coins, get the Android app.
          </p>
          <div className="gx-chips">
            <span>No sign-up</span>
            <span>Works offline on Wi-Fi</span>
            <span>iPhone friends play in the browser</span>
          </div>
        </div>
        <div className="gx-hero-art">
          <img
            src="/games/ultimate-imposter/feature.webp"
            alt="Ultimate Imposter logo with the tagline find the imposter"
            width={1024}
            height={500}
          />
        </div>
      </section>

      <section aria-labelledby="shots">
        <h2 id="shots">See it in action</h2>
        <div className="gx-shots" tabIndex={0} aria-label="Screenshots, scroll sideways">
          {SHOTS.map(([file, alt], i) => (
            <img
              key={file}
              src={`/games/ultimate-imposter/screens/${file}.webp`}
              alt={alt}
              width={720}
              height={1280}
              loading={i < 3 ? "eager" : "lazy"}
            />
          ))}
        </div>
      </section>

      <section id="how-to-play" aria-labelledby="how-title">
        <h2 id="how-title">How to play</h2>
        <ol className="gx-steps">
          {STEPS.map(([h, p]) => (
            <li key={h} className="gx-card">
              <h3>{h}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="iphone">
        <div className="gx-card gx-callout">
          <span className="gx-kicker">Friends on iPhone?</span>
          <h2 id="iphone">Nothing to install</h2>
          <p>
            <b>One phone for the group:</b> open{" "}
            <a href={`/${g.slug}/play`}>games.adsofstupid.com/ultimate-imposter/play</a> in Safari or Chrome and pass
            it around.
          </p>
          <p style={{ marginTop: 10 }}>
            <b>Everyone on their own phone:</b> host a game on an Android phone and friends scan the QR code in the
            lobby. The game opens right in their browser. Everyone just needs to be on the same Wi-Fi or the host&apos;s
            hotspot.
          </p>
        </div>
      </section>

      <section aria-labelledby="features">
        <h2 id="features">What&apos;s inside</h2>
        <ul className="gx-list">
          {FEATURES.map(([b, rest]) => (
            <li key={b} className="gx-card">
              <b>{b}</b> {rest}
            </li>
          ))}
          <li className="gx-card">
            <b>Optional one-time purchase</b> to remove ads and unlock all bonus packs
          </li>
        </ul>
      </section>

      <section>
        <p className="gx-lead">
          Perfect for house parties, road trips, college hostels, family nights and Diwali get-togethers.{" "}
          <span className="yellow">Gather your crew. Trust no one. Find the imposter.</span>
        </p>
        <p className="gx-crumb" style={{ marginTop: 18 }}>
          Questions or ideas? Write to <a href="mailto:hello@adsofstupid.com">hello@adsofstupid.com</a> ·{" "}
          <Link href={`/${g.slug}/privacy`}>Privacy policy</Link> · <Link href={`/${g.slug}/terms`}>Terms of use</Link>
        </p>
      </section>
    </main>
  );
}
