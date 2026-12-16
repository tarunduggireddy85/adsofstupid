import { Anek_Latin, Kalam } from "next/font/google";
import Image from "next/image";
import { FEATURED, PERSON } from "@/lib/portfolio";
import { ACCOUNTS, HELLO, SERVICES, SOURCE, STEPS } from "@/lib/freelance";
import { Calculator } from "./Calculator";
import s from "./rate-card.module.css";

const anek = Anek_Latin({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--anek", display: "swap" });
const kalam = Kalam({ subsets: ["latin"], weight: "400", variable: "--kalam", display: "swap" });

const inr = new Intl.NumberFormat("en-IN");

/* Rupees and paise in separate slots, so the decimal points line up. */
function Price({ value }: { value: number }) {
  const [rupees, paise] = String(value).split(".");
  return (
    <span className={s.price}>
      ₹{rupees}<small>{paise ? `.${paise}` : ""}</small>
    </span>
  );
}

export default function RateCard() {
  return (
    <div className={`${s.desk} ${anek.variable} ${kalam.variable}`}>
      <div className={s.paper}>
        <header className={s.head}>
          <p><b>{PERSON.name}</b><span>Freelance marketer, Pune</span></p>
          <a className={s.button} href={HELLO}>WhatsApp me</a>
        </header>

        <main>
          <section className={s.hero}>
            <h1>What one enquiry cost my clients</h1>
            <p className={s.lead}>I run Facebook and Instagram ads that get small businesses messages on WhatsApp. Before you ask what it costs, here is what it cost other people.</p>

            <table className={s.ledger}>
              <caption className={s.srOnly}>Cost per enquiry by client, cheapest first</caption>
              <thead>
                <tr><th scope="col">Client</th><th scope="col">Enquiries</th><th scope="col">Cost of each</th></tr>
              </thead>
              <tbody>
                {ACCOUNTS.map((a, i) => (
                  <tr key={a.id}>
                    <th scope="row">{a.client}<span>{a.story}</span></th>
                    <td className={s.count}>{inr.format(a.enquiries)}</td>
                    <td className={s.cost}>
                      <Price value={a.cost} />
                      {i === 0 && (
                        <>
                          <svg className={s.ring} viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true">
                            <path d="M118 8C62 2 10 18 8 46c-2 27 48 38 98 35 52-3 88-19 86-42C190 14 138 4 84 12" />
                          </svg>
                          <em className={s.pencil}>less than a chai</em>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={s.small}>{SOURCE}</p>
          </section>

          <section>
            <h2>What your budget would have bought</h2>
            <Calculator />
          </section>

          <section>
            <h2>One client, line by line</h2>
            <p className={s.lead}>{FEATURED.client} designs and builds homes. They wanted people planning a house to message them, not just scroll past.</p>
            <table className={`${s.ledger} ${s.lines}`}>
              <thead>
                <tr><th scope="col">Campaign</th><th scope="col">Result</th><th scope="col">Cost of each</th></tr>
              </thead>
              <tbody>
                {FEATURED.rows.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">{r.name}</th>
                    <td className={s.count}>{r.results}</td>
                    <td className={s.cost}>{r.cost}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr><th scope="row">Total spend ₹19,356</th><td className={s.count}>903 enquiries</td><td className={s.cost}>₹21</td></tr>
              </tfoot>
            </table>
            <p className={`${s.pencil} ${s.note}`}>The form cost 3 to 8 times more than WhatsApp, so I moved the budget to WhatsApp.</p>
          </section>

          <section>
            <h2>What you can hire me for</h2>
            <dl className={s.services}>
              {SERVICES.map((x) => (
                <div key={x.name}>
                  <dt>{x.name}</dt>
                  <dd>{x.what}</dd>
                  <dd className={s.proof}>{x.proof}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2>How we start</h2>
            <ol className={s.steps}>
              {STEPS.map((x) => (
                <li key={x.title}><h3>{x.title}</h3><p>{x.body}</p></li>
              ))}
            </ol>
          </section>

          <section className={s.contact}>
            <Image src={PERSON.photo} alt="Tharun Duggireddy" width={300} height={400} />
            <div>
              <h2>Tell me what you sell. I'll tell you what I'd run.</h2>
              <p><a className={s.button} href={HELLO}>WhatsApp {PERSON.phone}</a></p>
              <p><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
