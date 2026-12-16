"use client";

import { useState } from "react";
import { ACCOUNTS, wa } from "@/lib/freelance";
import s from "./rate-card.module.css";

const inr = new Intl.NumberFormat("en-IN");

export function Calculator() {
  const [id, setId] = useState("pg");
  const [budget, setBudget] = useState(5000);
  const account = ACCOUNTS.find((a) => a.id === id) ?? ACCOUNTS[0];
  const enquiries = Math.round(budget / account.cost);

  return (
    <div className={s.calc}>
      <div className={s.controls}>
        <fieldset>
          <legend>Your business is closest to a</legend>
          <div className={s.options}>
            {ACCOUNTS.filter((a) => a.id !== "pg-calls").map((a) => (
              <label key={a.id}>
                <input type="radio" name="business" value={a.id} checked={a.id === id} onChange={() => setId(a.id)} />
                <span>{a.business}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className={s.slider}>
          <span>Ad budget <output>₹{inr.format(budget)}</output></span>
          <input type="range" min={1000} max={20000} step={500} value={budget} onChange={(e) => setBudget(Number(e.target.value))} aria-valuetext={`${inr.format(budget)} rupees`} />
        </label>
      </div>
      <div className={s.answer} aria-live="polite">
        <p className={s.answerNumber}>{inr.format(enquiries)}</p>
        <p>enquiries, at the ₹{account.cost} each that {account.client} paid.</p>
        <p className={s.small}>This is arithmetic on a past campaign, not a forecast. Your city, offer and season change the price, and it usually rises as you spend more.</p>
        <a className={s.button} href={wa(`Hi Tharun, I run a business like this: ${account.business}. I can spend about ₹${inr.format(budget)} on ads. What would you suggest?`)}>
          Ask me about this budget
        </a>
      </div>
    </div>
  );
}
