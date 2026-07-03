import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxySA(req, "/api/super-admin/content/blog");
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as {
    category?: string; title?: string; excerpt?: string; author?: string;
  };
  if (!body.category?.trim() || !body.title?.trim() || !body.excerpt?.trim() || !body.author?.trim()) {
    return NextResponse.json({ error: "category, title, excerpt, author are required" }, { status: 400 });
  }

  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, "/api/super-admin/content/blog");
}
