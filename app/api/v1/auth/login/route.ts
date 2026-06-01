import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.email || !body?.password || !body?.role) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "email, password and role are required" } }, { status: 400 });
  }

  const { email, password, role } = body as { email: string; password: string; role: "seeker" | "employer" };
  const backendPath = role === "employer" ? "/api/employer/auth/login" : "/api/user/auth/login";

  let backendData: Record<string, unknown>;
  let status: number;
  try {
    const res = await fetch(`${BACKEND}${backendPath}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    backendData = await res.json();
    status = res.status;
  } catch {
    return NextResponse.json({ error: { code: "PROXY_ERROR", message: "Backend unavailable" } }, { status: 503 });
  }

  if (status !== 200) return NextResponse.json(backendData, { status });

  const jwt = (backendData.token ?? backendData.access_token ?? "") as string;
  const user = (backendData.user ?? backendData.employer ?? {}) as Record<string, unknown>;
  const userId = (user.userId ?? user.id ?? "unknown") as string;
  const cookieOpts = { httpOnly: true, secure: SECURE, sameSite: "lax" as const, maxAge: 3600, path: "/" };
  const tokenCookie = role === "employer" ? "employer-token" : "user-token";
  const sessionPrefix = role === "employer" ? "employer" : "seeker";

  const response = NextResponse.json({ success: true, data: { user, expiresIn: 3600 } });
  response.cookies.set(tokenCookie, jwt, cookieOpts);
  response.cookies.set("user-session", `${sessionPrefix}:${userId}`, cookieOpts);
  return response;
}
