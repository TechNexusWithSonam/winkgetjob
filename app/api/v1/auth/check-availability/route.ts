import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.email && !body?.phone) {
    return NextResponse.json(
      {
        success: false,
        error: { code: "VALIDATION_ERROR", message: "Email or phone is required." },
      },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(`${BACKEND}/api/v1/auth/check-availability`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: body.email, phone: body.phone }),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { success: false, error: { message: "Backend unavailable" } },
      { status: 503 },
    );
  }
}
