import { NextRequest } from "next/server";
import { HOME_CATEGORIES, HomeCategory } from "@/app/lib/data";
import { addAuditEntry } from "@/lib/super-admin/data";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const { id } = await params;
  const category = HOME_CATEGORIES.find((c) => c.slug === id || String((c as HomeCategory & { id?: number }).id) === id);
  if (!category) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Category not found", status: 404 } }, { status: 404 });
  }
  return Response.json({ success: true, data: category });
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const idx = HOME_CATEGORIES.findIndex(
    (c) => c.slug === id || String((c as HomeCategory & { id?: number }).id) === id
  );
  if (idx === -1) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Category not found", status: 404 } }, { status: 404 });
  }

  const body = await req.json() as Partial<Pick<HomeCategory, "name" | "slug" | "icon" | "count" | "bg" | "text">>;

  if (body.slug && body.slug !== HOME_CATEGORIES[idx].slug) {
    const conflict = HOME_CATEGORIES.find((c, i) => i !== idx && c.slug === body.slug);
    if (conflict) {
      return Response.json({ error: { code: "CONFLICT", message: "Slug already in use", status: 409 } }, { status: 409 });
    }
  }

  Object.assign(HOME_CATEGORIES[idx], body);

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Updated home category", target: HOME_CATEGORIES[idx].name,
    category: "Settings", severity: "Info", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ success: true, data: HOME_CATEGORIES[idx] });
}

export async function DELETE(_: Request, { params }: Ctx) {
  const { id } = await params;
  const idx = HOME_CATEGORIES.findIndex(
    (c) => c.slug === id || String((c as HomeCategory & { id?: number }).id) === id
  );
  if (idx === -1) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Category not found", status: 404 } }, { status: 404 });
  }

  const [removed] = HOME_CATEGORIES.splice(idx, 1);

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Deleted home category", target: removed.name,
    category: "Settings", severity: "Warning", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ success: true, data: removed });
}
