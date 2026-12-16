import {
  AD_TOTALS,
  AD_TOTALS_SOURCE,
  BUILDS,
  CAMPAIGNS,
  CERTIFICATIONS,
  CLAUDE_BUILT,
  CLAUDE_USE,
  CREATIVES,
  DOMAIN_KNOWLEDGE,
  EDUCATION,
  EXPERIENCE,
  FEATURED,
  HIGHLIGHTS,
  JOURNEY,
  KALKI_SCREENS,
  PERSON,
  PLATFORM,
  PORTFOLIO_URL,
  SKILLS,
  SOCIAL
} from "@/lib/portfolio";

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  jobTitle: "Digital Marketing Specialist",
  url: PORTFOLIO_URL,
  image: `${PORTFOLIO_URL}${PERSON.photo}`,
  email: `mailto:${PERSON.email}`,
  telephone: PERSON.phone,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "IntelliSource Technologies" },
  alumniOf: { "@type": "CollegeOrUniversity", name: EDUCATION.school },
  sameAs: [PERSON.linkedin, "https://www.adsofstupid.com"],
  knowsAbout: ["Performance marketing", "Meta Ads", "Google Ads", "Search engine optimization", "Lead generation", "Google Analytics 4", "Google Tag Manager", "Conversion tracking"]
};

export default function PortfolioPage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />

      {/* HERO */}
      <section className="pf-wrap pf-hero" aria-labelledby="pf-h1">
        <div className="pf-hero-text">
          <p className="pf-kicker"><span className="pf-dot" aria-hidden="true" />{PERSON.role} · {PERSON.location}</p>
          <h1 id="pf-h1">
            {PERSON.name}
            <span className="pf-h1-sub">Digital marketer who runs the ads, builds the site and tracks every lead</span>
          </h1>
          <p className="pf-lede">{PERSON.summary}</p>
          <div className="pf-actions">
            <a href={`mailto:${PERSON.email}`} className="pf-btn pf-btn-brand">Email me</a>
            <a href={PERSON.resume} className="pf-btn pf-btn-light" download>Download resume</a>
            <a href={PERSON.linkedin} className="pf-btn pf-btn-light" rel="noopener">LinkedIn</a>
          </div>
          <p className="pf-contact-line">
            <a href={PERSON.phoneHref}>{PERSON.phone}</a> · <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
          </p>
        </div>
        <div className="pf-hero-photo">
          <img src={PERSON.photo} alt={`${PERSON.name}, digital marketing specialist in Pune`} width={900} height={1200} fetchPriority="high" />
        </div>
      </section>

      <section className="pf-wrap" aria-label="Career highlights">
        <ul className="pf-highlights">
          {HIGHLIGHTS.map((h) => (
            <li key={h.label} className="pf-card">
              <b className="pf-num">{h.value}</b>
              <span>{h.label}</span>
              <small>{h.where}</small>
            </li>
          ))}
        </ul>
      </section>

      {/* JOURNEY */}
      <section id="journey" className="pf-wrap pf-section" aria-labelledby="journey-h">
        <h2 id="journey-h">My journey so far</h2>
        <p className="pf-intro">From a marketing degree to owning lead generation, then SEO, then building my own agency platform.</p>
        <ol className="pf-journey">
          {JOURNEY.map((m) => (
            <li key={m.year + m.title}>
              <span className="pf-year">{m.year}</span>
              <b>{m.title}</b>
              <span>{m.note}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="pf-wrap pf-section" aria-labelledby="exp-h">
        <h2 id="exp-h">Where I've worked</h2>
        <div className="pf-roles">
          {EXPERIENCE.map((r) => (
            <article key={r.company} className="pf-card pf-role">
              <header>
                <div>
                  <h3>{r.company}</h3>
                  <p className="pf-role-title">{r.title}</p>
                </div>
                <span className="pf-dates">{r.dates}</span>
              </header>
              <p className="pf-muted">{r.context}</p>
              <ul className="pf-points">
                {r.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <div className="pf-tags">{r.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="pf-wrap pf-section" aria-labelledby="skills-h">
        <h2 id="skills-h">Skills and tools</h2>
        <div className="pf-skills">
          {SKILLS.map((g) => (
            <div key={g.title} className="pf-card">
              <h3>{g.title}</h3>
              <ul className="pf-chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="pf-domain"><b>Domain knowledge:</b> {DOMAIN_KNOWLEDGE}</p>
      </section>

      {/* WORK */}
      <section id="work" className="pf-section" aria-labelledby="work-h">
        <div className="pf-wrap">
          <h2 id="work-h">Selected work</h2>
          <p className="pf-intro">Freelance and Ads of Stupid projects. Ad numbers are lifetime totals from Meta Ads Manager; social numbers are from the Instagram profiles.</p>
          <ul className="pf-totals">
            {AD_TOTALS.map((t) => (
              <li key={t.label}><b className="pf-num">{t.value}</b><span>{t.label}</span></li>
            ))}
          </ul>
          <p className="pf-source">{AD_TOTALS_SOURCE}</p>
        </div>

        {/* Featured case */}
        <div className="pf-wrap">
          <article className="pf-featured" aria-labelledby="featured-h">
            <div className="pf-featured-text">
              <span className="pf-badge">Case study · {FEATURED.sector}</span>
              <h3 id="featured-h">{FEATURED.title}</h3>
              <p>{FEATURED.intro}</p>
              <dl className="pf-brief">
                <div><dt>The brief</dt><dd>{FEATURED.brief}</dd></div>
                <div><dt>What I ran</dt><dd>{FEATURED.did}</dd></div>
                <div><dt>What it did</dt><dd>{FEATURED.result}</dd></div>
              </dl>
              <a href={FEATURED.link} className="pf-btn pf-btn-light" rel="noopener">See their Instagram</a>
            </div>
            <div className="pf-featured-data">
              <ul className="pf-featured-stats">
                {FEATURED.stats.map((s) => <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>)}
              </ul>
              <div className="pf-table-box">
                <table>
                  <caption>Campaign by campaign</caption>
                  <thead>
                    <tr><th scope="col">Campaign</th><th scope="col">Results</th><th scope="col">Cost each</th></tr>
                  </thead>
                  <tbody>
                    {FEATURED.rows.map((r) => (
                      <tr key={r.name}><td>{r.name}</td><td>{r.results}</td><td className={r.best ? "pf-best" : undefined}>{r.cost}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="pf-takeaway">{FEATURED.takeaway}</p>
            </div>
          </article>
        </div>

        {/* Campaign cards */}
        <div className="pf-wrap">
          <h3 className="pf-sub">More ad campaigns</h3>
          <div className="pf-grid">
            {CAMPAIGNS.map((c) => (
              <article key={c.client} className="pf-card pf-work">
                <div className="pf-work-stat"><b>{c.big}</b><span>{c.bigLabel}</span></div>
                <div className="pf-tags"><span>Meta ads</span><span>{c.sector}</span></div>
                <h4>{c.client}</h4>
                <p>{c.line}</p>
                <dl className="pf-metrics">
                  {c.metrics.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
                </dl>
              </article>
            ))}
          </div>
        </div>

        {/* Websites & app */}
        <div className="pf-wrap">
          <h3 className="pf-sub">Websites and app I built</h3>
          <div className="pf-builds">
            {BUILDS.map((b) => (
              <article key={b.name} className="pf-card pf-build">
                <div className="pf-build-img"><img src={b.img} alt={b.alt} loading="lazy" /></div>
                <span className="pf-muted pf-small">{b.kind}</span>
                <h4>{b.name}</h4>
                <p>{b.line}</p>
                <div className="pf-tags">{b.facts.map((f) => <span key={f}>{f}</span>)}</div>
                {b.href ? <a href={b.href} className="pf-link" rel="noopener">{b.hrefLabel}</a> : null}
              </article>
            ))}
          </div>
          <div className="pf-screens">
            {KALKI_SCREENS.map((s) => <img key={s.src} src={s.src} alt={s.alt} loading="lazy" width={506} height={900} />)}
          </div>
        </div>

        {/* Social & video */}
        <div className="pf-wrap">
          <h3 className="pf-sub">Social and video</h3>
          <div className="pf-grid">
            {SOCIAL.map((s) => (
              <article key={s.name} className="pf-card pf-work">
                <div className="pf-work-stat"><b>{s.big}</b><span>{s.bigLabel}</span></div>
                <h4>{s.name}</h4>
                <p>{s.line}</p>
                <dl className="pf-metrics">
                  {s.metrics.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
                </dl>
              </article>
            ))}
          </div>
        </div>

        {/* Creative wall */}
        <div className="pf-wrap">
          <h3 className="pf-sub">Ad creatives</h3>
          <p className="pf-intro">231 AI-made feed, story and square ads for 28 food, skincare and gifting brands, each pack built around a different hook.</p>
          <p className="pf-spec">Spec work: concepts I made to pitch, not ads these brands commissioned.</p>
          <div className="pf-wall">
            {CREATIVES.map((c) => <img key={c.src} src={c.src} alt={c.alt} loading="lazy" />)}
          </div>
        </div>
      </section>

      {/* PLATFORM */}
      <section id="platform" className="pf-wrap pf-section" aria-labelledby="platform-h">
        <div className="pf-platform">
          <div className="pf-platform-text">
            <span className="pf-badge pf-badge-light">The platform I built</span>
            <h2 id="platform-h">{PLATFORM.name}</h2>
            <p>{PLATFORM.intro}</p>
            <ul className="pf-chips pf-chips-dark">{PLATFORM.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <a href={PLATFORM.url} className="pf-btn pf-btn-brand">Visit the site</a>
          </div>
          <div className="pf-platform-img"><img src={PLATFORM.img} alt={PLATFORM.alt} loading="lazy" width={1200} height={750} /></div>
        </div>
        <div className="pf-features">
          {PLATFORM.features.map((f) => (
            <div key={f.title} className="pf-card">
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CLAUDE CODE */}
      <section id="ai" className="pf-wrap pf-section" aria-labelledby="ai-h">
        <h2 id="ai-h">How I work with Claude Code</h2>
        <p className="pf-intro">I use AI to ship work a small team normally would, and I build my own tooling so the output stays consistent and checked.</p>
        <div className="pf-ai">
          {CLAUDE_BUILT.map((c) => (
            <article key={c.name} className="pf-card pf-ai-card">
              <span className="pf-badge pf-badge-light">Built by me · {c.kind}</span>
              <h3><code>{c.name}</code></h3>
              <p>{c.line}</p>
              <ul className="pf-points">{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="pf-card pf-ai-use">
          <h3>Day to day</h3>
          <ul className="pf-points">{CLAUDE_USE.map((u) => <li key={u}>{u}</li>)}</ul>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="pf-wrap pf-section" aria-labelledby="edu-h">
        <h2 id="edu-h">Education and certifications</h2>
        <div className="pf-edu">
          <div className="pf-card">
            <h3>{EDUCATION.degree}</h3>
            <p>{EDUCATION.school}</p>
            <p className="pf-muted">{EDUCATION.dates} · {EDUCATION.grade}</p>
          </div>
          <div className="pf-card">
            <h3>Certifications</h3>
            <ul className="pf-points">{CERTIFICATIONS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="pf-wrap pf-section" aria-labelledby="contact-h">
        <div className="pf-cta">
          <div>
            <h2 id="contact-h">Hiring for a digital marketing role?</h2>
            <p>I'm happy to walk you through any campaign on this page: what I tested, what worked and what didn't.</p>
          </div>
          <div className="pf-actions">
            <a href={`mailto:${PERSON.email}`} className="pf-btn pf-btn-brand">Email me</a>
            <a href={PERSON.phoneHref} className="pf-btn pf-btn-light">Call {PERSON.phone}</a>
            <a href={PERSON.resume} className="pf-btn pf-btn-light" download>Resume (PDF)</a>
          </div>
        </div>
      </section>
    </main>
  );
}
