import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.email) {
    return NextResponse.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Email is required" } }, { status: 400 });
  }
  return NextResponse.json({ success: true, message: "You've been subscribed to our newsletter!" });
}
