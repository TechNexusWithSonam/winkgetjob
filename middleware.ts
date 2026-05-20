import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/super-admin/login") {
    // Already on login — if already authenticated, send to dashboard
    const session = request.cookies.get("sa-session");
    if (session?.value) {
      return NextResponse.redirect(new URL("/super-admin", request.url));
    }
    return NextResponse.next();
  }

  const session = request.cookies.get("sa-session");
  if (!session?.value) {
    const loginUrl = new URL("/super-admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/super-admin/:path*"],
};
