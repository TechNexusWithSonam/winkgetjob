import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { mockAdminList, ROLE_PERMISSIONS, AdminRole, AdminStatus } from "@/lib/mock-admins";

export async function GET(req: NextRequest) {
  const backendRes = await proxySA(req, "/api/super-admin/admins");
  if (backendRes.status === 200) return backendRes;

  const data = mockAdminList.map((a) => ({ ...a }));
  return NextResponse.json({ data });
}

export async function POST(req: NextRequest) {
  const backendRes = await proxySA(req, "/api/super-admin/admins");
  if (backendRes.status === 200 || backendRes.status === 201) return backendRes;

  const body = await req.json().catch(() => ({})) as { name?: string; email?: string; role?: string; password?: string };
  if (!body.name || !body.email || !body.password) {
    return NextResponse.json({ error: "name, email and password are required" }, { status: 400 });
  }

  const role = (body.role ?? "Moderator") as AdminRole;
  const newAdmin = {
    id: `a-${Date.now()}`,
    name: body.name,
    email: body.email,
    role,
    status: "Active" as AdminStatus,
    last_login: "Never",
    actions_count: 0,
    created_at: new Date().toISOString(),
    permissions: ROLE_PERMISSIONS[role] ?? [],
    password: body.password,
  };

  mockAdminList.unshift(newAdmin);
  return NextResponse.json(newAdmin, { status: 201 });
}
