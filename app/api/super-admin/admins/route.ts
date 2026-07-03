import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxySA(req, "/api/super-admin/admins");
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as { name?: string; email?: string; role?: string; password?: string };
  if (!body.name || !body.email || !body.password) {
    return NextResponse.json({ error: "name, email and password are required" }, { status: 400 });
  }

  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, "/api/super-admin/admins");
}
