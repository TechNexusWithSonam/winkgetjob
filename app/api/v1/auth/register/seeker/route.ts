import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Invalid request" } }, { status: 400 });
  }

  const { fullName, email, phone, password } = body;
  if (!fullName || !email || !phone || !password) {
    return NextResponse.json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "fullName, email, phone and password are required" },
    }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    data: {
      user: {
        id: `usr_${Math.random().toString(36).slice(2, 10)}`,
        fullName,
        email,
        role: "seeker",
        createdAt: new Date().toISOString(),
      },
      accessToken: `mock_access_${Date.now()}`,
      refreshToken: `mock_refresh_${Date.now()}`,
    },
    message: "Account created! Please verify your email.",
  }, { status: 201 });
}
