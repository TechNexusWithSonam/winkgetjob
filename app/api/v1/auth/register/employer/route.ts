import { NextRequest, NextResponse } from "next/server";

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

  return NextResponse.json({
    success: true,
    data: {
      user: {
        id: `usr_${Math.random().toString(36).slice(2, 10)}`,
        companyName,
        email,
        role: "employer",
        createdAt: new Date().toISOString(),
      },
      accessToken: `mock_access_${Date.now()}`,
      refreshToken: `mock_refresh_${Date.now()}`,
    },
    message: "Employer account created! Please verify your email.",
  }, { status: 201 });
}
