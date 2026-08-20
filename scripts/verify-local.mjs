/*
 * One-command check that this session's SEO/perf work is actually live on a
 * running server. Defaults to the local dev server; pass a URL to check any
 * environment (e.g. production after a deploy).
 *
 *   node scripts/verify-local.mjs
 *   node scripts/verify-local.mjs https://www.adsofstupid.com
 */

const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const FAQ_POST = "/blog/google-ads-vs-meta-ads-india"; // the one WITH an FAQ section
const PLAIN_POST = "/blog/stop-boosting-posts";        // the one WITHOUT

const g = s => `\x1b[32m${s}\x1b[0m`, r = s => `\x1b[31m${s}\x1b[0m`, d = s => `\x1b[2m${s}\x1b[0m`;
let pass = 0, fail = 0;

function check(name, ok, detail = "") {
  if (ok) { pass++; console.log(`  ${g("PASS")}  ${name}${detail ? d("  " + detail) : ""}`); }
  else { fail++; console.log(`  ${r("FAIL")}  ${name}${detail ? d("  " + detail) : ""}`); }
}

async function get(path) {
  const res = await fetch(BASE + path);
  return { status: res.status, type: res.headers.get("content-type") || "", body: await res.text() };
}

function schemaTypes(html) {
  return [...html.matchAll(/"@type":"([A-Za-z]+)"/g)].map(m => m[1]);
}

console.log(`\nChecking ${BASE}\n`);

try {
  await fetch(BASE + "/", { signal: AbortSignal.timeout(8000) });
} catch {
  console.log(r(`  Cannot reach ${BASE}. Start the dev server first:  npm run dev\n`));
  process.exit(1);
}

// --- llms.txt ---
console.log("llms.txt");
const llms = await get("/llms.txt");
check("returns 200", llms.status === 200, `got ${llms.status}`);
check("served as text/plain", llms.type.includes("text/plain"), llms.type);
check("has the Services section", llms.body.includes("## Services"));
check("lists all 3 services", (llms.body.match(/\/services\//g) || []).length >= 3);
check("lists published articles", llms.body.includes("## Articles"));

// --- FAQ schema ---
console.log("\nFAQPage schema");
const faqPage = await get(FAQ_POST);
const plainPage = await get(PLAIN_POST);
const faqTypes = schemaTypes(faqPage.body);
check("present on a post WITH an FAQ section", faqTypes.includes("FAQPage"));
check("absent on a post WITHOUT one", !schemaTypes(plainPage.body).includes("FAQPage"));
const qCount = (faqPage.body.match(/"@type":"Question"/g) || []).length;
check("extracted the 7 real questions", qCount === 7, `found ${qCount}`);
check("closing CTA NOT leaked into schema", !/"name":"Want someone to build this for you\?"/.test(faqPage.body));

// --- other structured data ---
console.log("\nOther structured data");
for (const t of ["BlogPosting", "BreadcrumbList", "Organization", "LocalBusiness", "Person"]) {
  check(`${t} present`, faqTypes.includes(t));
}
check("dateModified emitted", /"dateModified":"\d{4}-/.test(faqPage.body));

// --- internal linking ---
console.log("\nInternal linking");
check("post links UP to a service page", /href="\/services\/[a-z0-9-]+"/.test(plainPage.body));
// React splits adjacent text nodes with <!-- --> during SSR, so strip those
// before matching on rendered text.
const plainText = plainPage.body.replace(/<!--\s*-->/g, "");
check("uses descriptive anchor text", /More on [a-z]/.test(plainText),
  (plainText.match(/More on [a-z ]+/) || [""])[0].trim());

// --- images ---
console.log("\nImage optimisation");
const usesNextImage = plainPage.body.includes("/_next/image");
check("blog images go through next/image", usesNextImage);
check("hero is NOT lazy-loaded", !/<img[^>]*loading="lazy"[^>]*fetchPriority="high"/.test(faqPage.body));
check("responsive srcset generated", /srcSet=|srcset=/.test(plainPage.body) || !usesNextImage,
  usesNextImage ? "" : "skipped (remote images unoptimised)");

// --- voice fixes ---
console.log("\nContent voice fixes");
check('"stupidly simple" filler removed from the Google Ads post',
  !faqPage.body.includes("stupidly simple version"));
check("contractions applied", /It&#x27;s that time|It's that time/.test((await get("/blog/marketing-resolutions-that-will-bankrupt-you-in-2026")).body));

// --- crawl basics ---
console.log("\nCrawl basics");
const robots = await get("/robots.txt");
check("robots.txt served", robots.status === 200);
check("AI crawlers not blocked", /Allow:\s*\//.test(robots.body));
check("admin disallowed", /Disallow:\s*\/admin/.test(robots.body));
const sitemap = await get("/sitemap.xml");
check("sitemap.xml served", sitemap.status === 200);
check("sitemap includes blog posts", sitemap.body.includes("/blog/"));

console.log(`\n${fail === 0 ? g(`All ${pass} checks passed.`) : r(`${fail} failed`) + `, ${pass} passed.`}\n`);
process.exit(fail === 0 ? 0 : 1);
