import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const body = (await req.json().catch(() => ({}))) as { label?: string; value?: number };
  if (!body.label?.trim() || body.value === undefined || body.value === null) {
    return NextResponse.json({ error: "label and value are required" }, { status: 400 });
  }

  const cloned = new NextRequest(req.url, { method: "PUT", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, `/api/super-admin/content/about-stats/${id}`);
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxySA(req, `/api/super-admin/content/about-stats/${id}`);
}
