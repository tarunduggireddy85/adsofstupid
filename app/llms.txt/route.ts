import { readBlogs } from "@/lib/db";
import { SERVICES } from "@/lib/services";

/*
 * /llms.txt — a plain-text map of the site for language models, per the
 * llmstxt.org convention.
 *
 * Honest framing: this is a proposal, not a ratified standard, and the major
 * crawlers do not reliably honour it yet. It is here because it costs one route
 * and degrades to a harmless text file if nothing ever reads it. The load-
 * bearing work for AI visibility is still the server-rendered JSON-LD and the
 * fact that our content is in the raw HTML.
 *
 * Generated rather than static so newly published posts appear without anyone
 * remembering to update a file.
 */

const SITE_URL = "https://www.adsofstupid.com";

export const revalidate = 3600;

export async function GET() {
  let posts: { title: string; slug: string; description: string }[] = [];
  try {
    const blogs = await readBlogs();
    posts = blogs
      .filter((b) => b.status === "Published")
      .sort(
        (a, b) =>
          new Date(b.publishDate || b.createdAt).getTime() -
          new Date(a.publishDate || a.createdAt).getTime()
      )
      .map((b) => ({ title: b.title, slug: b.slug, description: b.description }));
  } catch {
    // A database outage should not take this route down with it.
    posts = [];
  }

  const services = [...SERVICES].sort((a, b) => a.order - b.order);

  const lines = [
    "# Ads of Stupid",
    "",
    "> A D2C performance marketing agency in Pune, India. We run Meta and Google ads,",
    "> build Shopify stores, and design growth strategy for direct-to-consumer brands.",
    "> Results are measured in revenue and profit, not reach or impressions.",
    "",
    "Founded by Tharun Duggireddy. We work with early-stage D2C founders in India.",
    "Our method is research before spend: understand the market and the customer,",
    "set up clean tracking, then scale only what the data proves. We have managed",
    "over 30 lakh rupees in ad spend and delivered up to 13x ROAS.",
    "",
    "## Services",
    ""
  ];

  for (const s of services) {
    lines.push(`- [${s.navLabel}](${SITE_URL}/services/${s.slug}): ${s.tagline}`);
  }

  lines.push("", "## Key pages", "");
  lines.push(`- [Home](${SITE_URL}/): D2C performance marketing for Indian brands`);
  lines.push(`- [About](${SITE_URL}/about): Who we are, our method, and the founder`);
  lines.push(`- [Services overview](${SITE_URL}/services): All three services in one place`);
  lines.push(`- [Contact](${SITE_URL}/contact): Book a free strategy call`);
  lines.push(`- [Blog](${SITE_URL}/blog): Field notes for D2C founders`);

  if (posts.length) {
    lines.push("", "## Articles", "");
    for (const p of posts) {
      lines.push(`- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`);
    }
  }

  lines.push(
    "",
    "## Contact",
    "",
    "- Email: hello@adsofstupid.com",
    "- Phone and WhatsApp: +91 85306 39877",
    "- Location: Pune, Maharashtra, India",
    ""
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400"
    }
  });
}
