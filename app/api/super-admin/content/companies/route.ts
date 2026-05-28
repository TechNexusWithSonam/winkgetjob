import { NextRequest } from "next/server";
import { TRUSTED_COMPANIES } from "@/app/lib/data";
import { addAuditEntry, nextCompanyId } from "@/lib/super-admin/data";

export async function GET() {
  return Response.json({ success: true, data: TRUSTED_COMPANIES, total: TRUSTED_COMPANIES.length });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name } = body as { name: string };

  if (!name?.trim()) {
    return Response.json({ error: { code: "VALIDATION_ERROR", message: "name is required", status: 400 } }, { status: 400 });
  }

  const fresh = { id: nextCompanyId(), name: name.trim() };
  TRUSTED_COMPANIES.push(fresh);

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Added trusted company", target: name.trim(),
    category: "Settings", severity: "Info", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ success: true, data: fresh }, { status: 201 });
}
