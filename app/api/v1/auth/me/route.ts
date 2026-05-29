import { NextRequest, NextResponse } from "next/server";
import { parseSessionToken, findById } from "@/lib/userStore";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("user-session")?.value;
  if (!token) {
    return NextResponse.json({ success: false, user: null }, { status: 401 });
  }
  const parsed = parseSessionToken(token);
  if (!parsed) {
    return NextResponse.json({ success: false, user: null }, { status: 401 });
  }
  const user = findById(parsed.id);
  if (!user) {
    return NextResponse.json({ success: false, user: null }, { status: 401 });
  }
  return NextResponse.json({
    success: true,
    user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role, companyName: user.companyName },
  });
}
