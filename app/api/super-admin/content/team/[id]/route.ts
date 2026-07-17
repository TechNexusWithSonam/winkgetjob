import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const body = await req.json().catch(() => ({})) as { name?: string; role?: string };
  if (!body.name?.trim() || !body.role?.trim()) return NextResponse.json({ error: "name and role required" }, { status: 400 });

  const cloned = new NextRequest(req.url, { method: "PUT", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, `/api/super-admin/content/team/${id}`);
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxySA(req, `/api/super-admin/content/team/${id}`);
}
