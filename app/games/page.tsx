import Link from "next/link";
import { PARTNER_GAMES, ULTIMATE_IMPOSTER } from "@/lib/games";

export default function GamesHome() {
  const g = ULTIMATE_IMPOSTER;
  return (
    <main className="gx-wrap">
      <section className="gx-hero">
        <span className="gx-kicker">Ads of Stupid Games</span>
        <h1>
          Games for <span className="pink">loud</span> nights <span className="yellow">in</span>
        </h1>
        <p className="gx-lead">
          Free party games to play with friends and family, on one phone or on Wi-Fi.
        </p>
      </section>

      <section aria-labelledby="our-games">
        <h2 id="our-games">Our games</h2>
        <Link href={`/${g.slug}`} className="gx-card gx-feature">
          <img
            src="/games/ultimate-imposter/feature.webp"
            alt="Ultimate Imposter, the secret-word party game"
            width={1024}
            height={500}
          />
          <div className="gx-feature-body">
            <img src={g.icon} alt="Ultimate Imposter app icon" width={72} height={72} />
            <div>
              <h3>{g.name}</h3>
              <p>{g.tagline}</p>
            </div>
            <span className="gx-go">Open ›</span>
          </div>
        </Link>
        <div className="gx-btns">
          {/* Plain <a>: /play is a static build, not a Next.js route. */}
          <a className="gx-btn primary" href={`/${g.slug}/play`}>▶ Play Ultimate Imposter in your browser</a>
        </div>
      </section>

      <section id="more-games" aria-labelledby="more-games-title">
        <div className="gx-section-head">
          <h2 id="more-games-title">More games</h2>
          <span className="gx-tag">Sponsored</span>
        </div>
        <div className="gx-partners">
          {PARTNER_GAMES.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="sponsored noopener"
              className="gx-card gx-partner"
            >
              <span className="pic" style={p.bg ? { background: p.bg } : undefined}>
                <img src={p.img} alt={`${p.name} games`} width={76} height={76} loading="lazy" />
              </span>
              <span>
                <h3>{p.name}</h3>
                <p>{p.line}</p>
                <span className="play">Play now ↗</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
