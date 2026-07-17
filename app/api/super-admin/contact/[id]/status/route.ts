import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({})) as { status?: string };
  if (!body.status?.trim()) return NextResponse.json({ error: "status required" }, { status: 400 });

  const cloned = new NextRequest(req.url, { method: "PATCH", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, `/api/super-admin/contact/${id}/status`);
}
