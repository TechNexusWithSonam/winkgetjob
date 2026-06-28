import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

// Demo accounts — used as fallback when backend is unavailable or returns 5xx
const DEMO_ACCOUNTS = [
  { email: "rahul.sharma@email.com", password: "Demo@123", role: "seeker",   id: "demo-seeker-1",   name: "Rahul Sharma" },
  { email: "hr@techvision.in",       password: "Demo@123", role: "employer", id: "demo-employer-1", name: "TechVision HR" },
  { email: "hr@techhire.com",        password: "TechHire@123", role: "employer", id: "demo-employer-2", name: "TechHire HR" },
];

function demoFallback(email: string, password: string, role: "seeker" | "employer") {
  const account = DEMO_ACCOUNTS.find(
    (a) => a.email === email && a.password === password && a.role === role
  );
  if (!account) return null;
  return account;
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.email || !body?.password || !body?.role) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "email, password and role are required" } }, { status: 400 });
  }

  const { email, password, role } = body as { email: string; password: string; role: "seeker" | "employer" };
  const backendPath = role === "employer" ? "/api/employer/auth/login" : "/api/user/auth/login";
  const cookieOpts = { httpOnly: true, secure: SECURE, sameSite: "lax" as const, maxAge: 3600, path: "/" };

  let backendData: Record<string, unknown> | null = null;
  let status = 0;
  let backendUnreachable = false;

  try {
    const res = await fetch(`${BACKEND}${backendPath}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    backendData = await res.json();
    status = res.status;
  } catch {
    backendUnreachable = true;
  }

  function setAuthCookies(
    response: NextResponse,
    opts: {
      jwt: string;
      refreshToken?: string;
      userId: string;
      role: "seeker" | "employer";
      fullName: string;
      email: string;
      companyName?: string;
      avatarUrl?: string | null;
    },
  ) {
    const tokenCookie = opts.role === "employer" ? "employer-token" : "user-token";
    const refreshCookie = opts.role === "employer" ? "employer-refresh-token" : "user-refresh-token";
    const sessionPrefix = opts.role === "employer" ? "employer" : "seeker";
    response.cookies.set(tokenCookie, opts.jwt, cookieOpts);
    if (opts.refreshToken) {
      response.cookies.set(refreshCookie, opts.refreshToken, {
        ...cookieOpts,
        maxAge: 7 * 24 * 60 * 60,
      });
    }
    response.cookies.set("user-session", `${sessionPrefix}:${opts.userId}`, cookieOpts);
    response.cookies.set(
      "user-profile",
      JSON.stringify({
        id: opts.userId,
        fullName: opts.fullName,
        email: opts.email,
        role: opts.role,
        ...(opts.companyName ? { companyName: opts.companyName } : {}),
        ...(opts.avatarUrl ? { avatarUrl: opts.avatarUrl } : {}),
      }),
      cookieOpts,
    );
  }

  // Backend succeeded
  if (status === 200 && backendData) {
    const jwt = (backendData.token ?? backendData.access_token ?? "") as string;
    const refreshToken = (backendData.refreshToken ?? backendData.refresh_token ?? "") as string;
    const user = (backendData.user ?? backendData.employer ?? {}) as Record<string, unknown>;
    const userId = (user.userId ?? user.id ?? "unknown") as string;
    const fullName =
      role === "employer"
        ? String(user.companyName ?? user.name ?? "User")
        : String(user.name ?? user.fullName ?? "User");
    const userEmail = String(user.email ?? email);
    const response = NextResponse.json({ success: true, data: { user, expiresIn: 3600 } });
    setAuthCookies(response, {
      jwt,
      refreshToken: refreshToken || undefined,
      userId,
      role,
      fullName,
      email: userEmail,
      companyName: role === "employer" ? String(user.companyName ?? "") : undefined,
      avatarUrl: (user.avatarUrl as string | null | undefined) ?? (user.logoUrl as string | null | undefined) ?? null,
    });
    return response;
  }

  // Backend unreachable only — demo login cannot call employer APIs
  const demo = backendUnreachable ? demoFallback(email, password, role) : null;
  if (demo) {
    const response = NextResponse.json({ success: true, data: { user: { id: demo.id, name: demo.name, email: demo.email }, expiresIn: 3600 } });
    setAuthCookies(response, {
      jwt: "demo-token",
      userId: demo.id,
      role,
      fullName: demo.name,
      email: demo.email,
    });
    return response;
  }

  // Backend returned an auth error (401/403) — surface it
  if (backendData) {
    return NextResponse.json(backendData, { status });
  }

  // Backend completely down and no demo match
  return NextResponse.json(
    { error: { code: "SERVICE_UNAVAILABLE", message: "Service is currently unavailable. Please try again later." } },
    { status: 503 }
  );
}
