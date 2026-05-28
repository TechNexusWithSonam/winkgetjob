import { NextRequest, NextResponse } from "next/server";
import { findByEmail, makeSessionToken } from "@/lib/userStore";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Invalid request" } }, { status: 400 });
  }

  const { email, password, role } = body as { email: string; password: string; role: "seeker" | "employer" };
  if (!email || !password || !role) {
    return NextResponse.json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Email, password, and role are required" },
    }, { status: 400 });
  }

  const user = findByEmail(email);
  if (!user || user.passwordHash !== password || user.role !== role) {
    return NextResponse.json({
      success: false,
      error: { code: "UNAUTHORIZED", message: "Invalid email or password." },
    }, { status: 401 });
  }

  const response = NextResponse.json({
    success: true,
    data: {
      user: { id: user.id, email: user.email, role: user.role, fullName: user.fullName },
      expiresIn: 3600,
    },
  });

  response.cookies.set("user-session", makeSessionToken(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60,
    path: "/",
  });

  return response;
}
