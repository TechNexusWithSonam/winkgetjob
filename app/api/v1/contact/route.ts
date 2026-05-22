import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ success: false, error: { code: "VALIDATION_ERROR", message: "Invalid JSON body" } }, { status: 400 });
  }

  const { name, email, subject, message, department } = body;
  if (!name || !email || !subject || !message || !department) {
    return NextResponse.json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "All required fields must be filled" },
    }, { status: 400 });
  }

  const ticketId = `TKT-${Date.now().toString().slice(-8)}`;

  return NextResponse.json({
    success: true,
    data: { ticketId, estimatedResponseTime: "24–48 hours" },
    message: `Message received! Your ticket ID is ${ticketId}. We'll reply within 24–48 hours.`,
  });
}
