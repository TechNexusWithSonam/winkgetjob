import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.fullName || !body?.email || !body?.password) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "fullName, email, and password are required",
        },
      },
      { status: 400 },
    );
  }

  const skillsList = String(body.skills ?? "")
    .split(",")
    .map((s: string) => s.trim())
    .filter(Boolean);
  if (skillsList.length === 0) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "At least one skill is required. Enter skills separated by commas.",
        },
      },
      { status: 400 },
    );
  }

  const payload = {
    name: body.fullName,
    email: body.email,
    password: body.password,
    phone: body.phone ?? "",
    skills: body.skills ?? "",
    bio: body.bio ?? "",
  };

  let data: Record<string, unknown>;
  let status: number;

  try {
    const res = await fetch(`${BACKEND}/api/user/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    data = await res.json().catch(() => ({}));
    status = res.status;
  } catch {
    return NextResponse.json(
      { success: false, error: { message: "Backend unavailable" } },
      { status: 503 },
    );
  }

  if (status !== 201) {
    const err = data as { error?: { message?: string } };
    return NextResponse.json(
      { success: false, error: { message: err.error?.message || "Registration failed" } },
      { status },
    );
  }

  const jwt = (data.token ?? "") as string;
  const refreshToken = (data.refreshToken ?? "") as string;
  const user = (data.user ?? {}) as Record<string, unknown>;
  const userId = (user.userId ?? user.id ?? "unknown") as string;
  const fullName = String(user.name ?? body.fullName);
  const email = String(user.email ?? body.email);

  const cookieOpts = { httpOnly: true, secure: SECURE, sameSite: "lax" as const, maxAge: 3600, path: "/" };

  const response = NextResponse.json(
    { success: true, data: { user, expiresIn: 3600 } },
    { status: 201 },
  );

  response.cookies.set("user-token", jwt, cookieOpts);
  if (refreshToken) {
    response.cookies.set("user-refresh-token", refreshToken, {
      ...cookieOpts,
      maxAge: 7 * 24 * 60 * 60,
    });
  }
  response.cookies.set("user-session", `seeker:${userId}`, cookieOpts);
  response.cookies.set(
    "user-profile",
    JSON.stringify({ id: userId, fullName, email, role: "seeker" }),
    cookieOpts,
  );

  return response;
}
