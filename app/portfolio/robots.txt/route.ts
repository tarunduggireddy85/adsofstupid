import { PORTFOLIO_URL } from "@/lib/portfolio";

// Served as portfolio.adsofstupid.com/robots.txt (middleware rewrites it here).
export const dynamic = "force-static";

export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${PORTFOLIO_URL}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
