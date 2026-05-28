import { NextRequest, NextResponse } from "next/server";
import { findByEmail, createUser, makeSessionToken } from "@/lib/userStore";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Invalid request" } }, { status: 400 });
  }

  const { companyName, contactName, email, phone, password, industry, companySize } = body;
  if (!companyName || !contactName || !email || !phone || !password || !industry || !companySize) {
    return NextResponse.json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "All fields are required" },
    }, { status: 400 });
  }

  if (findByEmail(email)) {
    return NextResponse.json({
      success: false,
      error: { code: "DUPLICATE_EMAIL", message: "An account with this email already exists." },
    }, { status: 409 });
  }

  const user = createUser({ role: "employer", email, passwordHash: password, fullName: contactName, companyName, phone, industry, companySize });

  const response = NextResponse.json({
    success: true,
    data: { user: { id: user.id, companyName: user.companyName, email: user.email, role: user.role, createdAt: user.createdAt } },
    message: "Employer account created! Welcome to WinkGetJob.",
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
