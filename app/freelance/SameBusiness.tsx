"use client";

import { useState } from "react";
import { ACCOUNTS } from "@/lib/freelance";
import s from "./freelance.module.css";

const inr = new Intl.NumberFormat("en-IN");

export function SameBusiness() {
  const [id, setId] = useState(ACCOUNTS[0].id);
  const a = ACCOUNTS.find((x) => x.id === id) ?? ACCOUNTS[0];

  return (
    <>
      <div className={s.msg}>
        <p>Probably. Pick the closest one:</p>
        <div className={s.chips} role="group" aria-label="Type of business">
          {ACCOUNTS.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.business}</button>
          ))}
        </div>
      </div>
      <div className={`${s.msg} ${s.result}`} aria-live="polite">
        <p><b>{a.client}</b></p>
        <dl>
          <div><dt>Enquiries</dt><dd>{inr.format(a.enquiries)}</dd></div>
          <div><dt>Cost of each</dt><dd>₹{a.cost}</dd></div>
        </dl>
        <p>{a.story}</p>
      </div>
    </>
  );
}
