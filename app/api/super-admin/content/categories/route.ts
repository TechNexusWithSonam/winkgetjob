import { NextRequest } from "next/server";
import { HOME_CATEGORIES } from "@/app/lib/data";
import { addAuditEntry, nextCategoryId } from "@/lib/super-admin/data";

export async function GET() {
  return Response.json({ success: true, data: HOME_CATEGORIES, total: HOME_CATEGORIES.length });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, slug, icon, count, bg, text } = body as {
    name: string; slug: string; icon: string; count: string; bg: string; text: string;
  };

  if (!name?.trim() || !slug?.trim() || !icon?.trim()) {
    return Response.json({ error: { code: "VALIDATION_ERROR", message: "name, slug, and icon are required", status: 400 } }, { status: 400 });
  }
  if (HOME_CATEGORIES.find((c) => c.slug === slug.trim())) {
    return Response.json({ error: { code: "CONFLICT", message: "A category with this slug already exists", status: 409 } }, { status: 409 });
  }

  const fresh = {
    id: nextCategoryId(),
    name: name.trim(),
    slug: slug.trim(),
    icon: icon.trim(),
    count: count?.trim() || "0 freelancers",
    bg: bg?.trim() || "bg-gray-50",
    text: text?.trim() || "text-gray-600",
  };
  HOME_CATEGORIES.push(fresh as typeof HOME_CATEGORIES[number]);

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Added home category", target: name.trim(),
    category: "Settings", severity: "Info", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ success: true, data: fresh }, { status: 201 });
}
