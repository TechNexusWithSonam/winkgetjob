import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.email || !body?.password) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "email and password required" } }, { status: 400 });
  }
  let data: Record<string, unknown>;
  let status: number;
  try {
    const res = await fetch(`${BACKEND}/api/auth/super-admin/login`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    data = await res.json();
    status = res.status;
  } catch {
    return NextResponse.json({ error: "Backend unavailable" }, { status: 503 });
  }
  if (status !== 200) return NextResponse.json(data, { status });

  const jwt = (data.access_token ?? data.token ?? "") as string;
  const cookieOpts = { httpOnly: true, secure: SECURE, sameSite: "lax" as const, maxAge: 3600, path: "/" };
  const response = NextResponse.json({ success: true, ...data });
  response.cookies.set("sa-token", jwt, cookieOpts);
  response.cookies.set("sa-session", `SuperAdmin:${jwt}`, cookieOpts);
  return response;
}
