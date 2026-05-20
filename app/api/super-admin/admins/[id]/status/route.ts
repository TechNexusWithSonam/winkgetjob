import { NextRequest } from "next/server";
import { admins, addAuditEntry } from "@/lib/super-admin/data";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const { status } = body as { status: "Active" | "Suspended" };

  const admin = admins.find((a) => a.id === id);
  if (!admin) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Admin not found", status: 404 } }, { status: 404 });
  }
  if (admin.role === "Super Admin") {
    return Response.json({ error: { code: "INSUFFICIENT_ROLE", message: "Cannot modify a Super Admin account", status: 403 } }, { status: 403 });
  }

  admin.status = status;
  const updated_at = new Date().toISOString();

  addAuditEntry({
    timestamp: updated_at,
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: status === "Suspended" ? "Suspended admin account" : "Restored admin account",
    target: `${admin.email} (${admin.id})`,
    category: "Admin", severity: "Critical", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ id, status, updated_at });
}
