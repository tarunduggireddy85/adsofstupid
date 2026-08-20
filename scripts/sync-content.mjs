/*
 * Push the corrected post copy from lib/mockBlogs.ts into a live database.
 *
 * Why this exists: mockBlogs.ts only SEEDS an empty blogs table. Once a database
 * has rows, editing the file changes nothing on the running site. So the voice
 * fixes shipped in the repo but never reached production.
 *
 * DRY RUN BY DEFAULT. It shows what would change and writes nothing until you
 * pass --apply.
 *
 *   node scripts/sync-content.mjs https://www.adsofstupid.com
 *   node scripts/sync-content.mjs https://www.adsofstupid.com --apply
 *
 * Env: ADMIN_USERNAME, ADMIN_PASSWORD (the same credentials you use at /login).
 *
 * Only the `content` field is synced. Titles, SEO fields and images are left
 * alone, so anything you have edited in the admin panel survives.
 */

import { readFileSync } from "fs";

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const BASE = (args.find(a => !a.startsWith("--")) || "http://localhost:3000").replace(/\/$/, "");
const { ADMIN_USERNAME, ADMIN_PASSWORD } = process.env;

const g = s => `\x1b[32m${s}\x1b[0m`, r = s => `\x1b[31m${s}\x1b[0m`;
const y = s => `\x1b[33m${s}\x1b[0m`, d = s => `\x1b[2m${s}\x1b[0m`;
const die = m => { console.error(r("✗ " + m)); process.exit(1); };

// Read the corrected copy straight out of the committed JSON mirror, so this
// script needs no TypeScript loader.
let repoPosts;
try {
  repoPosts = JSON.parse(readFileSync("data/blogs.json", "utf-8"));
} catch (e) {
  die("Could not read data/blogs.json: " + e.message);
}

if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
  die("Set ADMIN_USERNAME and ADMIN_PASSWORD to the credentials for " + BASE);
}

console.log(`\n${apply ? r("APPLY") : g("DRY RUN")}  ->  ${BASE}\n`);

const login = await fetch(`${BASE}/api/admin/login`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD })
}).catch(e => die(`Cannot reach ${BASE} (${e.message})`));

if (!login.ok) die(`Login failed (${login.status}). Check the credentials for this environment.`);
const cookie = (login.headers.getSetCookie?.() || [login.headers.get("set-cookie")])
  .filter(Boolean).map(s => s.split(";")[0]).join("; ");
if (!cookie) die("Login returned no session cookie.");

const res = await fetch(`${BASE}/api/blogs`, { headers: { Cookie: cookie } });
if (!res.ok) die(`Could not list posts (${res.status}).`);
const livePosts = await res.json();

let changed = 0, same = 0, missing = 0, failed = 0;

for (const repo of repoPosts) {
  const live = livePosts.find(p => p.slug === repo.slug);
  if (!live) { missing++; console.log(`  ${y("MISSING")}  ${repo.slug} ${d("(not in this database)")}`); continue; }

  if (live.content === repo.content) { same++; console.log(`  ${d("same    ")} ${repo.slug}`); continue; }

  changed++;
  const before = live.content.length, after = repo.content.length;
  console.log(`  ${y("DIFFERS")}  ${repo.slug} ${d(`${before} -> ${after} chars`)}`);

  // Show which known tics disappear, so the change is legible before applying.
  for (const probe of ["stupidly simple version", "It is that time of year", "You are not Tata",
                       "Here is the thing", "here's what almost nobody tells you"]) {
    if (live.content.includes(probe) && !repo.content.includes(probe)) {
      console.log(`             ${d("removes: \"" + probe + "\"")}`);
    }
  }

  if (!apply) continue;

  const put = await fetch(`${BASE}/api/blogs/${live.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify({ content: repo.content })
  });
  if (put.ok) console.log(`             ${g("updated")}`);
  else { failed++; console.log(`             ${r("failed " + put.status)}`); }
}

console.log(
  `\n  ${changed} differ, ${same} already correct` +
  (missing ? `, ${missing} missing` : "") + (failed ? `, ${r(failed + " failed")}` : "")
);

if (!apply && changed) {
  console.log(d(`\n  Nothing was written. Re-run with --apply to push these changes.\n`));
} else if (apply && changed) {
  console.log(d(`\n  Public pages revalidate within 60s (ISR).\n`));
} else {
  console.log("");
}
