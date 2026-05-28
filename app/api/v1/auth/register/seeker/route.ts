import { NextRequest, NextResponse } from "next/server";
import { findByEmail, createUser, makeSessionToken } from "@/lib/userStore";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Invalid request" } }, { status: 400 });
  }

  const { fullName, email, phone, password, skills, bio } = body;
  if (!fullName || !email || !phone || !password) {
    return NextResponse.json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "fullName, email, phone and password are required" },
    }, { status: 400 });
  }

  if (findByEmail(email)) {
    return NextResponse.json({
      success: false,
      error: { code: "DUPLICATE_EMAIL", message: "An account with this email already exists." },
    }, { status: 409 });
  }

  const user = createUser({ role: "seeker", email, passwordHash: password, fullName, phone, skills, bio });

  const response = NextResponse.json({
    success: true,
    data: { user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role, createdAt: user.createdAt } },
    message: "Account created! Welcome to WinkGetJob.",
  }, { status: 201 });

  response.cookies.set("user-session", makeSessionToken(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60,
    path: "/",
  });

  return response;
}
