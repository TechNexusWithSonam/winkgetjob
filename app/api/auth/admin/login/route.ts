import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

// maxAge is the browser-side cookie lifetime, not the JWT's own validity — kept longer than
// the ~1hr access token so the cookie is still sent (and can be silently refreshed) after
// the token itself expires. See lib/proxy.ts's ACCESS_COOKIE_MAX_AGE for the matching logic.
const COOKIE_OPTS = { httpOnly: true, secure: SECURE, sameSite: "lax" as const, maxAge: 7 * 24 * 3600, path: "/" };

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null) as { email?: string; password?: string } | null;
  if (!body?.email || !body?.password) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Email and password are required." } }, { status: 400 });
  }

  try {
    const res = await fetch(`${BACKEND}/api/admin/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({})) as Record<string, unknown>;

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    const jwt = (data.access_token ?? data.token ?? "") as string;
    const refreshToken = data.refresh_token as string | undefined;
    const admin = (data.admin ?? {}) as Record<string, unknown>;
    const role = (admin.role ?? "Admin") as string;
    const response = NextResponse.json({ success: true, ...data });
    response.cookies.set("admin-token", jwt, COOKIE_OPTS);
    response.cookies.set("admin-session", `${role}:${jwt}`, COOKIE_OPTS);
    if (refreshToken) {
      response.cookies.set("admin-refresh-token", refreshToken, COOKIE_OPTS);
    }
    return response;
  } catch {
    return NextResponse.json(
      { error: { code: "BACKEND_UNAVAILABLE", message: "Unable to reach the server. Please try again shortly." } },
      { status: 503 },
    );
  }
}
