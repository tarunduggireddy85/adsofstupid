import { SERVICES, type Service } from "./services";
import type { BlogPost } from "./mockBlogs";

/*
 * Internal linking for the blog — the pillar-and-cluster wiring.
 *
 * Two jobs:
 *   1. serviceForPost()  — link every post UP to the one service page it feeds.
 *      This is how a content cluster passes authority to the pages that sell.
 *      Without it the blog is an island: traffic arrives and never reaches a
 *      money page.
 *   2. relatedPosts()    — link posts SIDEWAYS to genuinely related ones,
 *      instead of whichever three happen to be newest.
 *
 * Pure data + pure functions (no React, no "use client") so this can be
 * imported by Server Components, metadata, and the sitemap alike.
 */

/* Which service pillar each blog category feeds. Categories come from
   BLOG_CATEGORIES in mockBlogs.ts; keep this map in step with it. */
const CATEGORY_TO_SERVICE: Record<string, string> = {
  "Performance Marketing": "performance-marketing",
  "Web Development": "ecommerce-store-setup",
  Conversion: "ecommerce-store-setup",
  Strategy: "d2c-growth-strategy"
};

/** The service page this post should link up to, if its category maps to one. */
export function serviceForPost(post: Pick<BlogPost, "category">): Service | undefined {
  const slug = CATEGORY_TO_SERVICE[post.category];
  return slug ? SERVICES.find((s) => s.slug === slug) : undefined;
}

function normalise(tag: string) {
  return tag.toLowerCase().trim();
}

function publishedTime(post: BlogPost) {
  return new Date(post.publishDate || post.createdAt).getTime();
}

/**
 * Posts genuinely related to `current`, best first.
 *
 * Scored on shared tags (3 each — the strongest topical signal we store) plus a
 * shared category (2). Ties, and posts that share nothing, fall back to most
 * recent, so this always returns a full set even on a small blog.
 */
export function relatedPosts(current: BlogPost, all: BlogPost[], limit = 3): BlogPost[] {
  const currentTags = new Set((current.tags ?? []).map(normalise).filter(Boolean));

  return all
    .filter((p) => p.slug !== current.slug && p.status === "Published")
    .map((post) => {
      let score = 0;
      for (const tag of post.tags ?? []) {
        if (currentTags.has(normalise(tag))) score += 3;
      }
      if (post.category === current.category) score += 2;
      return { post, score };
    })
    .sort((a, b) => b.score - a.score || publishedTime(b.post) - publishedTime(a.post))
    .slice(0, limit)
    .map((entry) => entry.post);
}
