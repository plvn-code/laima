import { NextResponse, type NextRequest } from "next/server";

/** Russian has no prefix (rewritten to /ru/… internally), Kazakh lives under /kz/…; /ru/… redirects to the clean URL. */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/kz" || pathname.startsWith("/kz/")) return NextResponse.next();
  if (pathname === "/ru" || pathname.startsWith("/ru/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  const url = req.nextUrl.clone();
  url.pathname = `/ru${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|images|video|brand|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|favicon.ico).*)"],
};
