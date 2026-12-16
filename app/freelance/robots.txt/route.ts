import { FREELANCE_URL } from "@/lib/freelance";

// Served as freelance.adsofstupid.com/robots.txt (middleware rewrites it here).
export const dynamic = "force-static";

export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${FREELANCE_URL}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
