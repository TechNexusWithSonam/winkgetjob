import { NextRequest, NextResponse } from "next/server";
import { admins } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const session = request.cookies.get("sa-session");

  if (!session?.value) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "Not authenticated", status: 401 } },
      { status: 401 }
    );
  }

  // In this mock, the session token maps to ADM-001 (the Super Admin)
  const admin = admins.find((a) => a.role === "Super Admin");

  if (!admin) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Admin not found", status: 404 } },
      { status: 404 }
    );
  }

  return NextResponse.json({
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
    permissions: admin.permissions,
    status: admin.status,
  });
}
