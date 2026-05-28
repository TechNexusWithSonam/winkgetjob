import { NextRequest } from "next/server";
import { TRUSTED_COMPANIES } from "@/app/lib/data";
import { addAuditEntry } from "@/lib/super-admin/data";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const { id } = await params;
  const company = TRUSTED_COMPANIES.find((c) => c.id === Number(id));
  if (!company) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Company not found", status: 404 } }, { status: 404 });
  }
  return Response.json({ success: true, data: company });
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const idx = TRUSTED_COMPANIES.findIndex((c) => c.id === Number(id));
  if (idx === -1) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Company not found", status: 404 } }, { status: 404 });
  }

  const body = await req.json();
  const { name } = body as { name?: string };

  if (name !== undefined) {
    if (!name.trim()) {
      return Response.json({ error: { code: "VALIDATION_ERROR", message: "name cannot be empty", status: 400 } }, { status: 400 });
    }
    TRUSTED_COMPANIES[idx].name = name.trim();
  }

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Updated trusted company", target: TRUSTED_COMPANIES[idx].name,
    category: "Settings", severity: "Info", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ success: true, data: TRUSTED_COMPANIES[idx] });
}

export async function DELETE(_: Request, { params }: Ctx) {
  const { id } = await params;
  const idx = TRUSTED_COMPANIES.findIndex((c) => c.id === Number(id));
  if (idx === -1) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Company not found", status: 404 } }, { status: 404 });
  }

  const [removed] = TRUSTED_COMPANIES.splice(idx, 1);

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Removed trusted company", target: removed.name,
    category: "Settings", severity: "Warning", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ success: true, data: removed });
}
