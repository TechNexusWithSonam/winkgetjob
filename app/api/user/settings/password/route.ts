import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  const body = await req.json() as { currentPassword: string; newPassword: string };
  const { currentPassword, newPassword } = body;

  if (!currentPassword || !newPassword) {
    return NextResponse.json({ success: false, message: "Both current and new password are required." }, { status: 400 });
  }

  if (newPassword.length < 8) {
    return NextResponse.json({ success: false, message: "New password must be at least 8 characters." }, { status: 400 });
  }

  // In production: verify currentPassword against hashed DB value, then update
  return NextResponse.json({ success: true, message: "Password updated successfully." });
}
