import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.name || !body?.email || !body?.password) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "name, email, and password are required", status: 400 } },
      { status: 400 }
    );
  }
  const skillsList = String(body.skills ?? "")
    .split(",")
    .map((s: string) => s.trim())
    .filter(Boolean);
  if (skillsList.length === 0) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "At least one skill is required. Enter skills separated by commas.", status: 400 } },
      { status: 400 },
    );
  }
  // forward only known fields to backend
  const payload: Record<string, unknown> = {
    name: body.name,
    email: body.email,
    password: body.password,
    ...(body.phone  !== undefined && { phone: body.phone }),
    ...(body.skills !== undefined && { skills: body.skills }),
    ...(body.bio    !== undefined && { bio: body.bio }),
  };

  let data: Record<string, unknown>;
  let status: number;
  try {
    const res = await fetch(`${BACKEND}/api/user/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    data = await res.json();
    status = res.status;
  } catch {
    return NextResponse.json({ error: "Backend unavailable" }, { status: 503 });
  }

  if (status !== 201) return NextResponse.json(data, { status });

  const jwt = (data.token ?? "") as string;
  const user = (data.user ?? {}) as Record<string, unknown>;
  const userId = (user.id ?? "unknown") as string;
  const cookieOpts = { httpOnly: true, secure: SECURE, sameSite: "lax" as const, maxAge: 3600, path: "/" };
  const response = NextResponse.json({ success: true, data: { user, token: jwt, expiresIn: 3600 } }, { status: 201 });
  response.cookies.set("user-token", jwt, cookieOpts);
  response.cookies.set("user-session", `seeker:${userId}`, cookieOpts);
  return response;
}
