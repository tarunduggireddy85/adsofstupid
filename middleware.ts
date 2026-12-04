import { NextResponse, type NextRequest } from "next/server";

/*
 * games.adsofstupid.com is served by this app. Requests on the games host are
 * rewritten to the /games routes (games.adsofstupid.com/ultimate-imposter →
 * /games/ultimate-imposter). On the main site, /games redirects to the
 * subdomain so each page has one address.
 *
 * Locally, open http://games.localhost:3000 to see the games host.
 * Files in /public (e.g. /app-ads.txt) are not touched and work on every host.
 */
export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  const { pathname, search } = req.nextUrl;
  const isGamesHost = host.startsWith("games.");

  if (isGamesHost) {
    // Old-style /games/... links on the subdomain: drop the prefix.
    if (pathname === "/games" || pathname.startsWith("/games/")) {
      const url = req.nextUrl.clone();
      url.pathname = pathname.slice("/games".length) || "/";
      return NextResponse.redirect(url, 308);
    }
    const url = req.nextUrl.clone();
    // The browser version of a game is a static build in public/games/<slug>/play/.
    // Files are served as they are; any other path under /play is the game's page.
    const play = pathname.match(/^\/([a-z0-9-]+)\/play(\/.*)?$/);
    if (play) {
      const hasExt = /\.[a-z0-9]+$/i.test(pathname);
      url.pathname = hasExt ? `/games${pathname}` : `/games/${play[1]}/play/index.html`;
      return NextResponse.rewrite(url);
    }
    url.pathname = pathname === "/" ? "/games" : `/games${pathname}`;
    return NextResponse.rewrite(url);
  }

  const isGamesPath = pathname === "/games" || pathname.startsWith("/games/");
  if (isGamesPath && host.endsWith("adsofstupid.com")) {
    const rest = pathname.slice("/games".length) || "/";
    return NextResponse.redirect(`https://games.adsofstupid.com${rest}${search}`, 308);
  }

  // The games sitemap and robots only belong to the games host.
  if (pathname === "/games/sitemap.xml" || pathname === "/games/robots.txt") {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  // Pages only: skip Next internals, API routes and files with an extension,
  // except the two the games host needs its own copy of.
  matcher: [
    "/((?!_next/|api/|.*\\..*).*)",
    "/sitemap.xml",
    "/robots.txt",
    "/games/sitemap.xml",
    "/games/robots.txt",
    // Browser game builds (their JS, CSS and images have extensions).
    "/:slug/play/:path*"
  ]
};
