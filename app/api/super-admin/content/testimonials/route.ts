import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxySA(req, "/api/super-admin/content/testimonials");
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as { name?: string; quote?: string };
  if (!body.name?.trim() || !body.quote?.trim()) {
    return NextResponse.json({ error: "name and quote are required" }, { status: 400 });
  }

  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, "/api/super-admin/content/testimonials");
}
