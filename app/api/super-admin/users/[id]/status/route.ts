import { NextRequest } from "next/server";
import { platformUsers, addAuditEntry } from "@/lib/super-admin/data";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const { status } = body as { status: "Active" | "Suspended" };

  const user = platformUsers.find((u) => u.id === id);
  if (!user) {
    return Response.json({ error: { code: "NOT_FOUND", message: "User not found", status: 404 } }, { status: 404 });
  }

  user.status = status;
  const updated_at = new Date().toISOString();

  addAuditEntry({
    timestamp: updated_at,
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: status === "Suspended" ? "Suspended user account" : "Restored user account",
    target: `${user.name} (${user.id})`,
    category: "User", severity: "Warning", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ id, status, updated_at });
}
