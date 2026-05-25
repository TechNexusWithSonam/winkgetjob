import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Super-admin guard ────────────────────────────────────────────────────
  if (pathname.startsWith("/super-admin")) {
    if (pathname === "/super-admin/login") {
      const saSession = request.cookies.get("sa-session");
      if (saSession?.value) {
        return NextResponse.redirect(new URL("/super-admin", request.url));
      }
      return NextResponse.next();
    }

    const saSession = request.cookies.get("sa-session");
    if (!saSession?.value) {
      return NextResponse.redirect(new URL("/super-admin/login", request.url));
    }
    return NextResponse.next();
  }

  // ── Admin guard ─────────────────────────────────────────────────────────
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") {
      const adminSession = request.cookies.get("admin-session");
      if (adminSession?.value) {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
      return NextResponse.next();
    }

    const adminSession = request.cookies.get("admin-session")?.value ?? "";
    const validAdmin = adminSession.startsWith("Admin:") || adminSession.startsWith("Moderator:") || adminSession.startsWith("Finance:");
    if (!validAdmin) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return NextResponse.next();
  }

  // ── User / employer guard ────────────────────────────────────────────────
  const userSession = request.cookies.get("user-session")?.value ?? "";
  const role = userSession.startsWith("employer:") ? "employer"
    : userSession.startsWith("seeker:") ? "seeker"
    : null;

  // Redirect away from login if already authenticated
  if (pathname === "/login") {
    if (role === "employer") return NextResponse.redirect(new URL("/employer", request.url));
    if (role === "seeker") return NextResponse.redirect(new URL("/dashboard", request.url));
    return NextResponse.next();
  }

  // Employer dashboard: must be logged in as employer
  if (pathname.startsWith("/employer")) {
    if (!role) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (role === "seeker") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  // Freelancer/seeker dashboard: must be logged in as seeker
  if (pathname.startsWith("/dashboard")) {
    if (!role) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (role === "employer") {
      return NextResponse.redirect(new URL("/employer", request.url));
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/super-admin/:path*", "/admin/:path*", "/employer/:path*", "/dashboard/:path*", "/login"],
};
