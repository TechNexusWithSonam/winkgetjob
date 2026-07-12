import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxySA(req, "/api/super-admin/content/categories");
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as { name?: string; slug?: string; icon?: string; image_url?: string };
  if (!body.name?.trim() || !body.slug?.trim() || (!body.icon?.trim() && !body.image_url?.trim())) {
    return NextResponse.json({ error: "name, slug, and an icon or image are required" }, { status: 400 });
  }

  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, "/api/super-admin/content/categories");
}
