import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_PAGES } from "./lib/constants";

/** Sends visitors without a session to the admin login, and back again. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
  matcher: ["/admin/:path*"],
};
