import { NextRequest } from "next/server";
import { settings, addAuditEntry } from "@/lib/super-admin/data";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const { enabled } = body as { enabled: boolean };

  const feat = settings.features.find((f) => f.id === id);
  if (!feat) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Feature not found", status: 404 } }, { status: 404 });
  }

  feat.enabled = enabled;
  const updated_at = new Date().toISOString();

  addAuditEntry({
    timestamp: updated_at,
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: `Feature '${feat.label}' ${enabled ? "enabled" : "disabled"}`,
    target: feat.label,
    category: "Settings", severity: "Critical", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ id, enabled, updated_at });
}
