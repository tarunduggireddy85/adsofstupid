"use client";

import { useState } from "react";
import { wa } from "@/lib/freelance";
import s from "./freelance.module.css";

const NEEDS = ["more enquiries", "reels and ads", "a website or store", "help with SEO"];
const BUDGETS = ["under ₹5,000", "₹5,000 to ₹20,000", "over ₹20,000", "not decided yet"];

export function Composer() {
  const [business, setBusiness] = useState("");
  const [need, setNeed] = useState(NEEDS[0]);
  const [budget, setBudget] = useState(BUDGETS[3]);

  const message = `Hi Tharun, I run ${business.trim() || "a small business"} and I need ${need}. My monthly ad budget is ${budget}.`;

  return (
    <div className={s.composer}>
      <label>I run
        <input value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="a homestay in Mahabaleshwar" maxLength={80} />
      </label>
      <label>I need
        <select value={need} onChange={(e) => setNeed(e.target.value)}>{NEEDS.map((n) => <option key={n}>{n}</option>)}</select>
      </label>
      <label>Monthly ad budget
        <select value={budget} onChange={(e) => setBudget(e.target.value)}>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select>
      </label>
      <p className={s.ask} aria-live="polite">{message}</p>
      <a className={s.send} href={wa(message)}>Open this in WhatsApp</a>
      <p className={s.hint}>Nothing is sent until you press send in WhatsApp.</p>
    </div>
  );
}
