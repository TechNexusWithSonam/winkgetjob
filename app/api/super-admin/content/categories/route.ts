import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { getCategories, addCategory, MockCategory } from "@/lib/mock-content";

export async function GET(req: NextRequest) {
  const res = await proxySA(req, "/api/super-admin/content/categories");
  if (res.status === 200) return res;
  return NextResponse.json({ data: getCategories() });
}

export async function POST(req: NextRequest) {
  const res = await proxySA(req, "/api/super-admin/content/categories");
  if (res.status === 200 || res.status === 201) return res;
  const body = await req.json().catch(() => ({})) as Partial<MockCategory>;
  if (!body.name?.trim() || !body.slug?.trim() || !body.icon?.trim()) {
    return NextResponse.json({ error: "name, slug, and icon are required" }, { status: 400 });
  }
  const cat: MockCategory = {
    name: body.name, slug: body.slug, icon: body.icon,
    count: body.count ?? "", bg: body.bg ?? "bg-blue-50", text: body.text ?? "text-blue-600",
  };
  return NextResponse.json({ data: addCategory(cat) }, { status: 201 });
}
