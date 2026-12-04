import { GAMES_URL } from "@/lib/games";

// Served as games.adsofstupid.com/robots.txt (middleware rewrites it here).
export const dynamic = "force-static";

export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${GAMES_URL}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
