import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";

export async function GET(req: NextRequest) {
  const cookieStore = await cookies();
  const session = cookieStore.get("user-session")?.value ?? "";
  const isEmployer = session.startsWith("employer:");
  const token = cookieStore.get(isEmployer ? "employer-token" : "user-token")?.value ?? "";
  const path = isEmployer ? "/api/employer/auth/me" : "/api/user/auth/me";
  try {
    const res = await fetch(`${BACKEND}${path}`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: "Backend unavailable" }, { status: 503 });
  }
}
