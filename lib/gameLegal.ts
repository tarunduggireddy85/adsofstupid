import { readFileSync } from "node:fs";
import path from "node:path";

/*
 * The game's privacy policy and terms live as plain HTML in
 * content/games/<slug>/, copied from the game project's public/ folder
 * (the same files the app shows under Settings → Privacy & legal).
 * When the app's policy changes, copy the new file here so both match.
 */
export function readGameLegal(slug: string, file: "privacy" | "terms") {
  const html = readFileSync(path.join(process.cwd(), "content", "games", slug, `${file}.html`), "utf8");
  const main = html.match(/<main>([\s\S]*?)<\/main>/)?.[1] ?? "";
  const pageTitle = html.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
  const body = main
    // In-app links point at sibling .html files; on the site they are routes.
    .replace(/href="(privacy|terms)\.html"(\s+target="_self")?/g, `href="/${slug}/$1"`)
    // External links open in a new tab, as they did in the app.
    .replace(/<a href="(https?:)/g, '<a target="_blank" rel="noopener" href="$1');
  return { body, pageTitle };
}
