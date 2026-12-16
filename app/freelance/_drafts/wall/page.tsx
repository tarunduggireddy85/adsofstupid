import { Hind, Rozha_One } from "next/font/google";
import Image from "next/image";
import { BUILDS, PERSON } from "@/lib/portfolio";
import { HELLO, SERVICES, SOURCE, SPEC_NOTE, STEPS } from "@/lib/freelance";
import s from "./wall.module.css";

const rozha = Rozha_One({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--rozha", display: "swap" });
const hind = Hind({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], variable: "--hind", display: "swap" });

const HERO_ADS = [
  ["brownie-company", "Ad for the Homemade Brownie Company: 700,000 brownies a year"],
  ["mountain-goat-soap", "Ad for Mountain Goat Soap: soap worth climbing for"],
  ["red-rooster-coffee", "Ad for Red Rooster Coffee: number 2 coffee of the year 2025"],
  ["clara-fritz-balm", "Ad for Clara and Fritz balm: whipped"]
];
const MORE_ADS = [
  ["pickle-shickle", "Ad for Pickle Shickle chutney"],
  ["aazol-laddu", "Ad for Aazol gond laddu: Ajji was right"],
  ["whitetail-goat-soap", "Ad for Whitetail Lane Farm goat milk soap"],
  ["gatherwise-serum", "Ad for Gatherwise serum: calm"],
  ["mandy-candles", "Ad for Mandy and Co candles: these are candles, seriously"],
  ["victorian-candle", "Ad for the Victorian Candle Co: 120 hours of candlelight"],
  ["origin-sandalwood-soap", "Ad for Origin red sandalwood soap"],
  ["afternoon-paws", "Ad for Afternoon Paws Christmas dog biscuits"]
];

function Ad({ ad: [file, alt], eager }: { ad: string[]; eager?: boolean }) {
  return (
    <figure className={s.ad}>
      <Image src={`/portfolio/creatives/${file}.webp`} alt={alt} fill sizes="(max-width: 760px) 50vw, 25vw" priority={eager} />
      <figcaption>Spec ad</figcaption>
    </figure>
  );
}

export default function Wall() {
  const [store, app] = BUILDS;
  return (
    <main className={`${s.page} ${rozha.variable} ${hind.variable}`}>
      <section className={s.wall}>
        <div className={s.hero}>
          <p>{PERSON.name}, freelance marketer in Pune</p>
          <h1>Ads that get you messages, not just likes</h1>
          <div>
            <p>I make the ad, run it on Facebook and Instagram, and count what each enquiry costs you.</p>
            <a className={s.button} href={HELLO}>WhatsApp me</a>
          </div>
        </div>
        {HERO_ADS.map((a) => <Ad key={a[0]} ad={a} eager />)}
      </section>

      <section className={s.results} aria-labelledby="results">
        <h2 id="results" className={s.bandTitle}>What the ads brought in</h2>
        <div className={s.stay}>
          <b>₹2.34</b>
          <p>is what one booking enquiry cost Balaji Homestay. Less than a cup of chai, 260 times over.</p>
        </div>
        <div className={s.pg}>
          <b>1,412</b>
          <p>people messaged Nexa PG about a bed. Each message cost ₹4.73.</p>
        </div>
        <div className={s.vinyl}>
          <b>8,449</b>
          <p>store visits for Wave Vinyl over Black Friday, at ₹0.82 each.</p>
        </div>
        <div className={s.reel}>
          <b>379K</b>
          <p>views on one site reel for Shiv Nirman, a builder. I edited it, and ran the ads that brought 903 enquiries at ₹21 each.</p>
        </div>
        <p className={s.source}>{SOURCE}</p>
      </section>

      <section aria-labelledby="ads">
        <div className={s.adsHead}>
          <h2 id="ads">More from the wall</h2>
          <p>{SPEC_NOTE}</p>
        </div>
        <div className={s.wall}>{MORE_ADS.map((a) => <Ad key={a[0]} ad={a} />)}</div>
      </section>

      <section className={s.hire} aria-labelledby="hire">
        <h2 id="hire">What I can put up for you</h2>
        <ul>
          {SERVICES.map((x) => (
            <li key={x.name}><h3>{x.name}</h3><p>{x.what}</p></li>
          ))}
        </ul>
      </section>

      <section className={s.builds} aria-label="Things I built">
        <div className={s.store}>
          <Image src={store.img} alt={store.alt} width={1200} height={692} sizes="(max-width: 760px) 100vw, 60vw" />
          <h2>An online store for {store.name}</h2>
          <p>{store.line}</p>
        </div>
        <div className={s.app}>
          <Image src={app.img} alt={app.alt} width={506} height={900} sizes="(max-width: 760px) 60vw, 25vw" />
          <div>
            <h2>An app of my own, {app.name}</h2>
            <p>A daily Panchang in four languages that works offline. I built it and grew it with a reel series.</p>
            <a href={app.href} rel="noopener">{app.hrefLabel}</a>
          </div>
        </div>
      </section>

      <section className={s.street} aria-labelledby="contact">
        <div className={s.board}>
          <h2 id="contact">This space is available</h2>
          <p>for your shop, PG, homestay, brand or app</p>
          <a className={s.phone} href={PERSON.phoneHref}>{PERSON.phone.replace("+91 ", "")}</a>
          <div className={s.actions}>
            <a className={s.button} href={HELLO}>WhatsApp me</a>
            <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
          </div>
        </div>
        <div className={s.legs} aria-hidden="true" />
        <ol className={s.steps}>
          {STEPS.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.body}</p></li>)}
        </ol>
      </section>
    </main>
  );
}
