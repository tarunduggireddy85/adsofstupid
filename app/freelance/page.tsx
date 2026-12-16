import { Baloo_2, Mukta } from "next/font/google";
import Image from "next/image";
import { BUILDS, PERSON } from "@/lib/portfolio";
import { ACCOUNTS, HELLO, SERVICES, SOURCE, SPEC_NOTE } from "@/lib/freelance";
import { Composer } from "./Composer";
import { SameBusiness } from "./SameBusiness";
import s from "./freelance.module.css";

const baloo = Baloo_2({ subsets: ["latin", "latin-ext"], variable: "--baloo", display: "swap" });
const mukta = Mukta({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], variable: "--mukta", display: "swap" });

const ADS = [
  ["aazol-laddu", "Ad for Aazol gond laddu, 'Ajji was right'"],
  ["brownie-company", "Ad for the Homemade Brownie Company"],
  ["mountain-goat-soap", "Ad for Mountain Goat Soap, 'soap worth climbing for'"],
  ["clara-fritz-balm", "Ad for Clara and Fritz whipped balm"],
  ["red-rooster-coffee", "Ad for Red Rooster Coffee"],
  ["mandy-candles", "Ad for Mandy and Co sweet-shaped candles"]
];

const QUESTIONS = {
  do: "What do you actually do?",
  same: "Have you worked with a business like mine?",
  cost: "How much will one enquiry cost me?",
  make: "Can you make the ads and the website too?",
  need: "What do you need from me?",
  fail: "What if an ad doesn't work?",
  fee: "What do you charge?"
};

function Turn({ id, children }: { id: keyof typeof QUESTIONS; children: React.ReactNode }) {
  return (
    <section id={id} className={s.turn}>
      <h2 className={s.ask}>{QUESTIONS[id]}</h2>
      {children}
    </section>
  );
}

export default function FreelancePage() {
  const max = Math.max(...ACCOUNTS.map((a) => a.cost));
  return (
    <div className={`${s.page} ${baloo.variable} ${mukta.variable}`}>
      <header className={s.side}>
        <Image className={s.photo} src={PERSON.photo} alt="Tharun Duggireddy" width={900} height={1200} priority />
        <div className={s.intro}>
          <p className={s.name}>{PERSON.name}, freelance marketer in Pune</p>
          <h1>Ask me what you'd ask anyone before hiring them</h1>
          <a className={s.send} href={HELLO}>WhatsApp me</a>
          <nav aria-label="Questions">
            {Object.entries(QUESTIONS).map(([id, q]) => <a key={id} href={`#${id}`}>{q}</a>)}
          </nav>
        </div>
      </header>

      <main className={s.thread}>
        <Turn id="do">
          <div className={s.msg}><p>I get small businesses enquiries on WhatsApp, using Facebook and Instagram ads. So far my ads have started over 4,600 of those chats.</p></div>
          <div className={s.msg}>
            <p>Around that, I also do the things the ads depend on:</p>
            <ul>{SERVICES.slice(1).map((x) => <li key={x.name}><b>{x.name}.</b> {x.what}</li>)}</ul>
          </div>
        </Turn>

        <Turn id="same"><SameBusiness /></Turn>

        <Turn id="cost">
          <div className={s.msg}>
            <p>For my clients, it has been anywhere from ₹2.34 to ₹43.</p>
            <ul className={s.bars}>
              {ACCOUNTS.map((a) => (
                <li key={a.id}>
                  <span>{a.business}</span>
                  <i style={{ width: `${(a.cost / max) * 100}%` }} aria-hidden="true" />
                  <b>₹{a.cost}</b>
                </li>
              ))}
            </ul>
            <p className={s.hint}>{SOURCE}</p>
          </div>
          <div className={s.msg}><p>Yours depends on your city, your offer and how many others are advertising the same thing. A small test tells us more than my guess would.</p></div>
        </Turn>

        <Turn id="make">
          <div className={s.msg}><p>Yes. These are ads I made:</p></div>
          <ul className={s.strip} tabIndex={0} aria-label="Ads I made, scroll sideways">
            {ADS.map(([file, alt]) => (
              <li key={file}><Image src={`/portfolio/creatives/${file}.webp`} alt={alt} width={720} height={900} sizes="260px" /></li>
            ))}
          </ul>
          <div className={s.msg}><p className={s.hint}>{SPEC_NOTE}</p></div>
          <div className={s.msg}><p>And two things I built:</p></div>
          <div className={s.builds}>
            {BUILDS.map((b) => (
              <figure key={b.name} className={s.msg}>
                <Image src={b.img} alt={b.alt} width={b.href ? 506 : 1200} height={b.href ? 900 : 692} sizes="(max-width: 700px) 90vw, 340px" />
                <figcaption>
                  <b>{b.name}</b> {b.kind}
                  {b.href && <a href={b.href} rel="noopener">{b.hrefLabel}</a>}
                </figcaption>
              </figure>
            ))}
          </div>
        </Turn>

        <Turn id="need">
          <div className={s.msg}>
            <p>Three things:</p>
            <ol>
              <li>What you sell, who buys it, and where they live.</li>
              <li>Photos or videos of the real thing: the room, the site, the product.</li>
              <li>Someone to answer WhatsApp. An enquiry nobody replies to is money gone.</li>
            </ol>
          </div>
        </Turn>

        <Turn id="fail">
          <div className={s.msg}><p>Some won't. Finding that out cheaply is part of the job.</p></div>
          <div className={s.msg}><p>For Shiv Nirman, a builder, I ran a form ad and WhatsApp ads. Each form lead cost ₹78. Each chat cost between ₹9 and ₹23. So the budget moved to WhatsApp, and they ended up with 903 enquiries at about ₹21 each.</p></div>
        </Turn>

        <Turn id="fee">
          <div className={s.msg}><p>It depends on whether you need ads only, or ads plus reels and a website. Tell me below and I'll reply with a plan and a price.</p></div>
          <div className={s.msg}><p>The ad budget is separate. That part goes to Meta or Google, not to me.</p></div>
        </Turn>

        <section className={s.turn} aria-labelledby="start">
          <h2 id="start" className={s.yourTurn}>Your turn</h2>
          <Composer />
          <p className={s.other}>Or <a href={PERSON.phoneHref}>call {PERSON.phone}</a>, or <a href={`mailto:${PERSON.email}`}>email me</a>.</p>
        </section>
      </main>
    </div>
  );
}
