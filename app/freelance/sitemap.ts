import type { MetadataRoute } from "next";
import { FREELANCE_URL } from "@/lib/freelance";

// Served as freelance.adsofstupid.com/sitemap.xml (middleware rewrites it here).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${FREELANCE_URL}/`, lastModified: new Date("2026-12-16"), changeFrequency: "monthly", priority: 1 }];
}
