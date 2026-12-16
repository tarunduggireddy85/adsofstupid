import type { MetadataRoute } from "next";
import { PORTFOLIO_URL } from "@/lib/portfolio";

// Served as portfolio.adsofstupid.com/sitemap.xml (middleware rewrites it here).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${PORTFOLIO_URL}/`, lastModified: new Date("2026-12-08"), changeFrequency: "monthly", priority: 1 }];
}
