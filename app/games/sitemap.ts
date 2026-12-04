import type { MetadataRoute } from "next";
import { GAMES_URL, OUR_GAMES } from "@/lib/games";

// Served as games.adsofstupid.com/sitemap.xml (middleware rewrites it here).
export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date("2026-12-04");
  return [
    { url: `${GAMES_URL}/`, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    ...OUR_GAMES.flatMap((g) => [
      { url: `${GAMES_URL}/${g.slug}`, lastModified: updated, changeFrequency: "monthly" as const, priority: 0.9 },
      { url: `${GAMES_URL}/${g.slug}/play`, lastModified: updated, changeFrequency: "monthly" as const, priority: 0.8 },
      { url: `${GAMES_URL}/${g.slug}/privacy`, lastModified: updated, changeFrequency: "yearly" as const, priority: 0.3 },
      { url: `${GAMES_URL}/${g.slug}/terms`, lastModified: updated, changeFrequency: "yearly" as const, priority: 0.3 }
    ])
  ];
}
