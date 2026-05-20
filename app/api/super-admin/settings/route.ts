import { NextRequest } from "next/server";
import { settings, addAuditEntry } from "@/lib/super-admin/data";

export async function GET() {
  return Response.json(settings);
}

export async function PUT(request: NextRequest) {
  const body = await request.json();

  if (body.general) Object.assign(settings.general, body.general);

  if (body.features) {
    for (const patch of body.features as { id: string; enabled: boolean }[]) {
      const feat = settings.features.find((f) => f.id === patch.id);
      if (feat) feat.enabled = patch.enabled;
    }
  }

  if (body.security) Object.assign(settings.security, body.security);

  if (body.integrations) {
    for (const patch of body.integrations as { id: string; enabled: boolean }[]) {
      const intg = settings.integrations.find((i) => i.id === patch.id);
      if (intg) intg.enabled = patch.enabled;
    }
  }

  const saved_at = new Date().toISOString();
  addAuditEntry({
    timestamp: saved_at,
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Saved all settings", target: "System Settings",
    category: "Settings", severity: "Critical", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ saved_at });
}
