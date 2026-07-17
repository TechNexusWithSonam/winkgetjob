import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxySA(req, "/api/super-admin/content/team");
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as { name?: string; role?: string };
  if (!body.name?.trim() || !body.role?.trim()) return NextResponse.json({ error: "name and role required" }, { status: 400 });

  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, "/api/super-admin/content/team");
}
