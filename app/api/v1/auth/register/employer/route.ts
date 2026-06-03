import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.companyName || !body?.contactName || !body?.email || !body?.password) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "companyName, contactName, email, and password are required",
        },
      },
      { status: 400 },
    );
  }

  const payload = {
    companyName: body.companyName,
    contactName: body.contactName,
    email: body.email,
    password: body.password,
    phone: body.phone ?? "",
    industry: body.industry ?? "",
    companySize: body.companySize ?? "",
  };

  let data: Record<string, unknown>;
  let status: number;

  try {
    const res = await fetch(`${BACKEND}/api/employer/auth/register`, {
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
    return NextResponse.json(data, { status });
  }

  const jwt = (data.token ?? "") as string;
  const refreshToken = (data.refreshToken ?? "") as string;
  const user = (data.user ?? {}) as Record<string, unknown>;
  const userId = (user.userId ?? user.id ?? "unknown") as string;
  const fullName = String(user.companyName ?? user.name ?? body.companyName);
  const email = String(user.email ?? body.email);

  const cookieOpts = { httpOnly: true, secure: SECURE, sameSite: "lax" as const, maxAge: 3600, path: "/" };

  const response = NextResponse.json(
    { success: true, data: { user, expiresIn: 3600 }, message: data.message },
    { status: 201 },
  );

  response.cookies.set("employer-token", jwt, cookieOpts);
  if (refreshToken) {
    response.cookies.set("employer-refresh-token", refreshToken, {
      ...cookieOpts,
      maxAge: 7 * 24 * 60 * 60,
    });
  }
  response.cookies.set("user-session", `employer:${userId}`, cookieOpts);
  response.cookies.set(
    "user-profile",
    JSON.stringify({ id: userId, fullName, email, role: "employer" }),
    cookieOpts,
  );

  return response;
}
