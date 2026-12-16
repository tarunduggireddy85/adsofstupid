import { NextResponse, type NextRequest } from "next/server";

/*
 * Subdomains served by this app:
 *   games.adsofstupid.com     → /games routes
 *   portfolio.adsofstupid.com → /portfolio routes
 *   freelance.adsofstupid.com → /freelance routes
 *
 * Requests on a subdomain host are rewritten to its folder
 * (games.adsofstupid.com/ultimate-imposter → /games/ultimate-imposter).
 * On the main site, /games, /portfolio and /freelance redirect to their
 * subdomain so each page has one address.
 *
 * Locally, open http://games.localhost:3000 (or portfolio., freelance.).
 * Files in /public (e.g. /app-ads.txt) are not touched and work on every host.
 */
const SUBSITES = ["games", "portfolio", "freelance"] as const;

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  const { pathname, search } = req.nextUrl;

  for (const site of SUBSITES) {
    const prefix = `/${site}`;
    const onPrefix = pathname === prefix || pathname.startsWith(`${prefix}/`);

    if (host.startsWith(`${site}.`)) {
      // Old-style /site/... links on the subdomain: drop the prefix.
      if (onPrefix) {
        const url = req.nextUrl.clone();
        url.pathname = pathname.slice(prefix.length) || "/";
        return NextResponse.redirect(url, 308);
      }
      const url = req.nextUrl.clone();
      // The browser version of a game is a static build in public/games/<slug>/play/.
      // Files are served as they are; any other path under /play is the game's page.
      const play = site === "games" ? pathname.match(/^\/([a-z0-9-]+)\/play(\/.*)?$/) : null;
      if (play) {
        const hasExt = /\.[a-z0-9]+$/i.test(pathname);
        url.pathname = hasExt ? `/games${pathname}` : `/games/${play[1]}/play/index.html`;
        return NextResponse.rewrite(url);
      }
      url.pathname = pathname === "/" ? prefix : `${prefix}${pathname}`;
      return NextResponse.rewrite(url);
    }

    if (onPrefix && host.endsWith("adsofstupid.com")) {
      const rest = pathname.slice(prefix.length) || "/";
      return NextResponse.redirect(`https://${site}.adsofstupid.com${rest}${search}`, 308);
    }

    // Each subsite's sitemap and robots only belong to its own host.
    if (pathname === `${prefix}/sitemap.xml` || pathname === `${prefix}/robots.txt`) {
      return new NextResponse(null, { status: 404 });
    }
  }

  return NextResponse.next();
}

export const config = {
  // Pages only: skip Next internals, API routes and files with an extension,
  // except the sitemap/robots files each host needs its own copy of.
  matcher: [
    "/((?!_next/|api/|.*\\..*).*)",
    "/sitemap.xml",
    "/robots.txt",
    "/games/sitemap.xml",
    "/games/robots.txt",
    "/portfolio/sitemap.xml",
    "/portfolio/robots.txt",
    "/freelance/sitemap.xml",
    "/freelance/robots.txt",
    // Browser game builds (their JS, CSS and images have extensions).
    "/:slug/play/:path*"
  ]
};
