import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Invalid request" } }, { status: 400 });
  }

  const { email, password, role } = body;
  if (!email || !password || !role) {
    return NextResponse.json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Email, password, and role are required" },
    }, { status: 400 });
  }

  // Placeholder: accept any credentials and return a mock token
  const user = {
    id: `usr_${Math.random().toString(36).slice(2, 10)}`,
    email,
    role,
    fullName: role === "seeker" ? "Demo Seeker" : "Demo Employer",
    avatarUrl: null,
  };

  return NextResponse.json({
    success: true,
    data: {
      user,
      accessToken: `mock_access_${Date.now()}`,
      refreshToken: `mock_refresh_${Date.now()}`,
      expiresIn: 3600,
    },
  });
}
