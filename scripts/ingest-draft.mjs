/*
 * Ingest a generated article into the blog as a DRAFT.
 *
 * This is the landing point for an automated research/drafting pipeline. It
 * deliberately does NOT publish: everything arrives as a Draft so a human
 * rewrites it against content-voice-guide.md before it goes live.
 *
 * Usage:
 *   node scripts/ingest-draft.mjs <article.json>
 *   node scripts/ingest-draft.mjs <article.json> --dry-run   # lint only, no network
 *
 * Env (see .env.example):
 *   SITE_URL         defaults to http://localhost:3000
 *   ADMIN_USERNAME   same credentials you use at /login
 *   ADMIN_PASSWORD
 *
 * Input JSON — title, content required; everything else optional:
 *   { title, content, description, slug, featuredImage, category,
 *     tags: [], author, publishDate, seoTitle, seoDescription, seoKeywords }
 */

import { readFileSync } from "fs";

const SITE_URL = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const { ADMIN_USERNAME, ADMIN_PASSWORD } = process.env;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const file = args.find((a) => !a.startsWith("--"));

const c = {
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`
};

function die(msg) {
  console.error(c.red("✗ " + msg));
  process.exit(1);
}

if (!file) {
  die("No input file.\n  Usage: node scripts/ingest-draft.mjs <article.json> [--dry-run]");
}

// Mirrors utils/generateSlug.ts so slugs are identical to the ones the admin UI makes.
function generateSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/* ============================================================
   VOICE LINT — the mechanical half of content-voice-guide.md
   §7. Warns, never blocks: these are signals for the human
   rewriting the draft, not gates. Judgement stays human.
   ============================================================ */

const BANNED_PHRASES = [
  // §3.4 throat-clearing
  "here's what nobody tells you", "here's what almost nobody tells you",
  "what nobody tells you", "the truth is", "here's the thing",
  "let's be honest", "the reality is", "what most people don't realise",
  "what most people don't realize", "little known fact",
  // §3.6 filler intensifiers
  "stupidly simple", "incredibly powerful", "game-changing", "game changing",
  "at the end of the day", "it's important to note", "it is important to note",
  "needless to say", "in today's fast-paced", "in the world of",
  // generic AI connective tissue
  "delve into", "navigate the landscape", "unlock the power",
  "it's worth noting", "when it comes to"
];

/* Deliberately excludes "you have" / "we have": those only contract before a
   past participle. "You have ₹5 lakhs" must not become "You've ₹5 lakhs", and
   flagging it trains you to ignore the linter. Better to miss one than to cry
   wolf on every rupee figure in the post. */
const CONTRACTIBLE = [
  [/\bit is\b/gi, "it's"], [/\byou are\b/gi, "you're"], [/\bwe are\b/gi, "we're"],
  [/\bthey are\b/gi, "they're"], [/\bwe will\b/gi, "we'll"], [/\byou will\b/gi, "you'll"],
  [/\bdo not\b/gi, "don't"], [/\bdoes not\b/gi, "doesn't"], [/\bis not\b/gi, "isn't"],
  [/\bthat is\b/gi, "that's"], [/\bhere is\b/gi, "here's"], [/\bcannot\b/gi, "can't"],
  [/\bwill not\b/gi, "won't"]
];

function lint(post) {
  const warn = [];
  // Editorial <!-- --> notes aren't published prose; don't lint them.
  const body = (post.content || "").replace(/<!--[\s\S]*?-->/g, "");
  const lower = body.toLowerCase();

  // §2 — the non-negotiable: is a human actually in this?
  // Case-insensitive, so sentence-initial "We" and contractions like "We've"
  // and "I'd" count. A post can open in first person and never use bare "we".
  const firstPerson = /\b(I|we)\b/i.test(body);
  const hasRupee = /₹/.test(body);
  const hasNumber = /\b\d[\d,.]*\s*(%|x|×|lakh|crore|L\b|k\b)/i.test(body);
  if (!firstPerson) {
    warn.push([
      "HUMAN",
      "No first-person voice anywhere. §2 requires at least one thing only you could have written — a number you watched move, a mistake you made, something a client said."
    ]);
  }
  if (!hasRupee && !hasNumber) {
    warn.push(["HUMAN", "No concrete figures (₹, %, ×, lakh/crore). §5: every claim wants a number, a name, or a scene."]);
  }

  // §3.1 — expanded contractions
  const expanded = [];
  for (const [re] of CONTRACTIBLE) {
    const m = body.match(re);
    if (m) expanded.push(`${m[0]} ×${m.length}`);
  }
  if (expanded.length >= 3) {
    warn.push(["TIC", `Expanded contractions (§3.1) — contract by default: ${expanded.slice(0, 6).join(", ")}`]);
  }

  // §3.2 — em-dash budget, scaled to length. A flat "two" is right for a 500-word
  // post and absurd for a 2,000-word one, where a few parentheticals are fine.
  // Roughly one per 400 words, floor of two.
  const wordCount = body.trim().split(/\s+/).length;
  const dashBudget = Math.max(2, Math.round(wordCount / 400));
  // Count prose only. A dash in "### Step 2 — Start Google Ads" or a bullet
  // label like "- Cost Per Lead — cold audience" is structural punctuation,
  // not the run-on-sentence tic this rule is about.
  const prose = body
    .split("\n")
    .filter((l) => !/^\s*(#{1,6}\s|[-*]\s|\*\*[^*]+\*\*\s*[—:])/.test(l))
    .join("\n");
  const dashes = (prose.match(/—/g) || []).length;
  if (dashes > dashBudget) {
    warn.push(["TIC", `${dashes} em-dashes (§3.2 budget: ${dashBudget} at ${wordCount} words). Use a full stop, a colon, or brackets.`]);
  }

  // §3.4 / §3.6 — banned phrases. Longest first, and skip any phrase that is a
  // substring of one already reported, so "here's what nobody tells you" doesn't
  // also fire "what nobody tells you" on the same sentence.
  const hit = [];
  for (const p of [...BANNED_PHRASES].sort((a, b) => b.length - a.length)) {
    if (lower.includes(p) && !hit.some((h) => h.includes(p))) hit.push(p);
  }
  for (const p of hit) warn.push(["TIC", `Banned phrase (§3.4/§3.6): "${p}"`]);

  // §3.3 — rule-of-three close
  const tail = body.trim().split(/\n/).filter(Boolean).slice(-1)[0] || "";
  const sentences = tail.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 3);
  if (sentences.length === 3 && sentences.every((s) => s.split(/\s+/).length <= 8)) {
    warn.push(["TIC", "Closes on three short parallel sentences (§3.3). Break the meter — use two, or four."]);
  }

  // §3.5 — templated CTA
  // A closing CTA is fine. The tic is the *same* soft-empathy wrapper on every
  // post, so match those wrappers specifically, not the CTA itself.
  if (/\b(sounds familiar|if any of this|if something here clicked|you are not alone|you're not alone)\b/i.test(tail)) {
    warn.push(["TIC", "Closing looks like the templated book-a-call shape (§3.5). Write a different close."]);
  }

  // §6 — Title Case headings
  const titleCase = (body.match(/^#{1,4}\s+.*$/gm) || []).filter((h) => {
    const words = h.replace(/^#+\s+/, "").split(/\s+/).filter((w) => /^[A-Za-z]/.test(w));
    // Sentence case legitimately capitalises the first word, and acronyms are
    // always upper (COD, RTO, ROAS, CAC, D2C). Judge only what's left.
    const rest = words.slice(1).filter((w) => !/^[A-Z0-9]+$/.test(w));
    if (rest.length < 2) return false;
    const capped = rest.filter((w) => /^[A-Z]/.test(w)).length;
    return capped >= rest.length - 1;
  });
  if (titleCase.length) {
    warn.push(["STYLE", `Title Case heading(s) (§6, sentence case only): ${titleCase.slice(0, 3).map((h) => `"${h.trim()}"`).join(", ")}`]);
  }

  return warn;
}

/* ============================================================ */

let raw;
try {
  raw = JSON.parse(readFileSync(file, "utf-8"));
} catch (e) {
  die(`Could not read/parse ${file}: ${e.message}`);
}

if (!raw.title || !raw.content) die("Input needs at least `title` and `content`.");

const post = {
  title: raw.title,
  slug: raw.slug || generateSlug(raw.title),
  description: raw.description || "",
  content: raw.content,
  featuredImage: raw.featuredImage || "",
  category: raw.category || "Strategy",
  tags: Array.isArray(raw.tags) ? raw.tags : [],
  author: raw.author || "Tharun Duggireddy",
  publishDate: raw.publishDate || new Date().toISOString().split("T")[0],
  seoTitle: raw.seoTitle || raw.title,
  seoDescription: raw.seoDescription || raw.description || "",
  seoKeywords: raw.seoKeywords || "",
  // Forced. The whole safety property of this script is that it cannot publish.
  status: "Draft"
};

const words = post.content.trim().split(/\s+/).length;
console.log(c.bold(`\n  ${post.title}`));
console.log(c.dim(`  /${post.slug}  ·  ${post.category}  ·  ~${words} words\n`));

const warnings = lint(post);
if (warnings.length) {
  console.log(c.yellow(`  Voice lint — ${warnings.length} issue(s) to fix before publishing:\n`));
  for (const [tag, msg] of warnings) {
    console.log(`   ${c.yellow(tag.padEnd(6))} ${msg}`);
  }
  console.log(c.dim(`\n  Full checklist: content-voice-guide.md §7\n`));
} else {
  console.log(c.green("  Voice lint: clean. Still read it — the lint only catches the mechanical half.\n"));
}

if (dryRun) {
  console.log(c.dim("  --dry-run: nothing sent.\n"));
  process.exit(0);
}

if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
  die("ADMIN_USERNAME and ADMIN_PASSWORD must be set to upload.\n  Add them to .env.local, or re-run with --dry-run to lint only.");
}

// --- login -> session cookie -> create draft ---------------------------------

const login = await fetch(`${SITE_URL}/api/admin/login`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD })
}).catch((e) => die(`Could not reach ${SITE_URL} — is the server running? (${e.message})`));

if (!login.ok) die(`Login failed (${login.status}). Check ADMIN_USERNAME / ADMIN_PASSWORD.`);

const setCookie = login.headers.getSetCookie?.() || [login.headers.get("set-cookie")].filter(Boolean);
const cookie = setCookie.map((s) => s.split(";")[0]).join("; ");
if (!cookie) die("Login succeeded but returned no session cookie.");

const res = await fetch(`${SITE_URL}/api/blogs`, {
  method: "POST",
  headers: { "Content-Type": "application/json", Cookie: cookie },
  body: JSON.stringify(post)
});

if (!res.ok) {
  const payload = await res.json().catch(() => null);
  die(`Upload failed (${res.status}): ${payload?.error ?? res.statusText}`);
}

const created = await res.json();
console.log(c.green(`  ✓ Draft created — id ${created.id}`));
console.log(`  Edit:    ${SITE_URL}/admin/blogs/${created.id}/edit`);
console.log(`  Preview: ${SITE_URL}/blog/${created.slug}  ${c.dim("(drafts visible only while signed in)")}\n`);
