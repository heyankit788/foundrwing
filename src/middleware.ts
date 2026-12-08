import { NextResponse, type NextRequest } from "next/server";
import { isWingSlug } from "./data/wings";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/assets") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const host = request.headers.get("host") || "";
  const subdomain = host.split(":")[0].split(".")[0].toLowerCase();

  if (pathname === "/" && isWingSlug(subdomain)) {
    const url = request.nextUrl.clone();
    url.pathname = `/wings/${subdomain}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
