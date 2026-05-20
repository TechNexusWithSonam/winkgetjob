import { NextRequest } from "next/server";
import { admins, rolePermissions, addAuditEntry, nextAdminId, AdminRole } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const role = searchParams.get("role");
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.max(1, Number(searchParams.get("limit") ?? 50));

  let data = [...admins];
  if (status) data = data.filter((a) => a.status === status);
  if (role) data = data.filter((a) => a.role === role);

  const total = data.length;
  const paged = data.slice((page - 1) * limit, page * limit);
  return Response.json({ data: paged, total, page, limit });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, role } = body as { name: string; email: string; role: AdminRole };

  if (!name || !email || !role) {
    return Response.json({ error: { code: "VALIDATION_ERROR", message: "name, email, and role are required", status: 400 } }, { status: 400 });
  }
  if (role === "Super Admin") {
    return Response.json({ error: { code: "VALIDATION_ERROR", message: "Cannot create Super Admin via API", status: 400 } }, { status: 400 });
  }

  const fresh = {
    id: nextAdminId(),
    name, email, role,
    status: "Active" as const,
    last_login: "Never",
    actions_count: 0,
    created_at: new Date().toISOString(),
    permissions: rolePermissions[role],
  };
  admins.unshift(fresh);

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Created admin account", target: `${email} (${role})`,
    category: "Admin", severity: "Warning", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json(fresh, { status: 201 });
}
