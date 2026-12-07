import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_PAGES, PAGES } from "./lib/constants";

const BUSINESS_HOST = /^business\./i;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // business.babcocktorch.com serves the commercial page at its root.
  if (pathname === "/") {
    const host = request.headers.get("host") ?? "";
    if (BUSINESS_HOST.test(host)) {
      return NextResponse.rewrite(new URL(PAGES.business, request.url));
    }
    return NextResponse.next();
  }

  const token = request.cookies.get("torch-admin-token");
  const isAuthPage =
    pathname === ADMIN_PAGES.login || pathname === ADMIN_PAGES.setup;

  if (!token && !isAuthPage) {
    return NextResponse.redirect(new URL(ADMIN_PAGES.login, request.url));
  }

  if (token && isAuthPage) {
    return NextResponse.redirect(new URL(ADMIN_PAGES.dashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/admin/:path*"],
};
