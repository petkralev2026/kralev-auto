import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME } from "@/lib/constants";

/**
 * Guards every /admin/* route except /admin/login itself. See
 * app/actions/admin.ts for where the cookie is issued, and the comment
 * there about upgrading to real Supabase Auth for multi-staff setups.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin/login") return NextResponse.next();

  const expected = process.env.ADMIN_ACCESS_CODE;
  const cookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;

  if (!expected || cookie !== expected) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
