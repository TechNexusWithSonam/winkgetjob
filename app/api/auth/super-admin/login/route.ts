import { NextRequest, NextResponse } from "next/server";
import { admins } from "@/lib/super-admin/data";

const MOCK_PASSWORD = "Admin@123";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, password } = body as { email: string; password: string };

  const admin = admins.find((a) => a.email === email && a.role === "Super Admin");

  if (!admin || password !== MOCK_PASSWORD) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "Invalid email or password", status: 401 } },
      { status: 401 }
    );
  }

  const response = NextResponse.json({
    access_token: "mock-sa-token-001",
    expires_in: 3600,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      permissions: admin.permissions,
    },
  });

  response.cookies.set("sa-session", "mock-sa-token-001", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60,
    path: "/",
  });

  return response;
}
