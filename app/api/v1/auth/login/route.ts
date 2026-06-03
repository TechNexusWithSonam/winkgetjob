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

  try {
    const res = await fetch(`${BACKEND}${backendPath}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    backendData = await res.json();
    status = res.status;
  } catch {
    // backend unreachable — try demo fallback below
  }

  // Backend succeeded
  if (status === 200 && backendData) {
    const jwt = (backendData.token ?? backendData.access_token ?? "") as string;
    const user = (backendData.user ?? backendData.employer ?? {}) as Record<string, unknown>;
    const userId = (user.userId ?? user.id ?? "unknown") as string;
    const tokenCookie = role === "employer" ? "employer-token" : "user-token";
    const sessionPrefix = role === "employer" ? "employer" : "seeker";
    const response = NextResponse.json({ success: true, data: { user, expiresIn: 3600 } });
    response.cookies.set(tokenCookie, jwt, cookieOpts);
    response.cookies.set("user-session", `${sessionPrefix}:${userId}`, cookieOpts);
    return response;
  }

  // Backend failed — try demo credentials
  const demo = demoFallback(email, password, role);
  if (demo) {
    const tokenCookie = role === "employer" ? "employer-token" : "user-token";
    const sessionPrefix = role === "employer" ? "employer" : "seeker";
    const response = NextResponse.json({ success: true, data: { user: { id: demo.id, name: demo.name, email: demo.email }, expiresIn: 3600 } });
    response.cookies.set(tokenCookie, "demo-token", cookieOpts);
    response.cookies.set("user-session", `${sessionPrefix}:${demo.id}`, cookieOpts);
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
