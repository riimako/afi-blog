import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|_next|api|favicon|assets|robots.txt|sitemap.xml|manifest|browserconfig.xml).*)",
  ],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/error") {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL("/error", request.url));
}
