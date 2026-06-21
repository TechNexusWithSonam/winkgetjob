import { NextRequest, NextResponse } from "next/server";
import { mockAdminList } from "@/lib/mock-admins";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

const COOKIE_OPTS = { httpOnly: true, secure: SECURE, sameSite: "lax" as const, maxAge: 3600, path: "/" };

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null) as { email?: string; password?: string } | null;
  if (!body?.email || !body?.password) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Email and password are required." } }, { status: 400 });
  }

  // Try backend first
  try {
    const res = await fetch(`${BACKEND}/api/admin/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      const data = await res.json() as Record<string, unknown>;
      const jwt = (data.access_token ?? data.token ?? "") as string;
      const admin = (data.admin ?? {}) as Record<string, unknown>;
      const role = (admin.role ?? "Admin") as string;
      const response = NextResponse.json({ success: true, ...data });
      response.cookies.set("admin-token", jwt, COOKIE_OPTS);
      response.cookies.set("admin-session", `${role}:${jwt}`, COOKIE_OPTS);
      return response;
    }
  } catch {
    // backend unavailable — fall through to mock
  }

  // Mock fallback — check against in-memory admin list
  const admin = mockAdminList.find(
    (a) => a.email.toLowerCase() === body.email!.toLowerCase() &&
           a.password === body.password &&
           a.status === "Active",
  );

  if (!admin) {
    // Check if email exists but password is wrong or account inactive
    const exists = mockAdminList.find((a) => a.email.toLowerCase() === body.email!.toLowerCase());
    if (exists && exists.status !== "Active") {
      return NextResponse.json({ error: { code: "ACCOUNT_INACTIVE", message: "This account is suspended or inactive." } }, { status: 403 });
    }
    return NextResponse.json({ error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password." } }, { status: 401 });
  }

  const mockJwt = `admin-mock-${admin.id}`;
  const response = NextResponse.json({
    success: true,
    admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
  });
  response.cookies.set("admin-token", mockJwt, COOKIE_OPTS);
  response.cookies.set("admin-session", `${admin.role}:${mockJwt}`, COOKIE_OPTS);
  return response;
}
