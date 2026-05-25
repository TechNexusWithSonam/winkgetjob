import { NextRequest, NextResponse } from "next/server";

const MOCK_CREDENTIALS = {
  seeker: { email: "rahul.sharma@email.com", password: "Demo@123" },
  employer: { email: "hr@techvision.in", password: "Demo@123" },
};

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

  const creds = MOCK_CREDENTIALS[role];
  if (!creds || email !== creds.email || password !== creds.password) {
    return NextResponse.json({
      success: false,
      error: { code: "UNAUTHORIZED", message: "Invalid email or password. Use the demo credentials." },
    }, { status: 401 });
  }

  const user = {
    id: role === "seeker" ? "u1" : "e1",
    email,
    role,
    fullName: role === "seeker" ? "Rahul Sharma" : "TechVision Pvt Ltd",
  };

  const response = NextResponse.json({
    success: true,
    data: { user, expiresIn: 3600 },
  });

  response.cookies.set("user-session", `${role}:mock-token-001`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60,
    path: "/",
  });

  return response;
}
