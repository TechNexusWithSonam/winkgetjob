import { NextRequest, NextResponse } from "next/server";

const ADMIN_CREDENTIALS: Record<string, { password: string; role: string }> = {
  "priya.admin@winkgetjob.com": { password: "Admin@123", role: "Admin" },
  "karan.mod@winkgetjob.com": { password: "Admin@123", role: "Moderator" },
  "rohan.finance@winkgetjob.com": { password: "Admin@123", role: "Finance" },
};

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: { message: "Invalid request" } }, { status: 400 });

  const { email, password } = body as { email: string; password: string };
  const creds = ADMIN_CREDENTIALS[email];

  if (!creds || password !== creds.password) {
    return NextResponse.json(
      { error: { message: "Invalid email or password" } },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ success: true, role: creds.role });
  response.cookies.set("admin-session", `${creds.role}:mock-admin-token-001`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60,
    path: "/",
  });
  return response;
}
