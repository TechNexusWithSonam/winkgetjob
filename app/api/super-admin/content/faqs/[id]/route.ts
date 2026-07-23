import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const body = (await req.json().catch(() => ({}))) as { question?: string; answer?: string };
  if (!body.question?.trim() || !body.answer?.trim()) {
    return NextResponse.json({ error: "question and answer are required" }, { status: 400 });
  }

  const cloned = new NextRequest(req.url, { method: "PUT", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, `/api/super-admin/content/faqs/${id}`);
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxySA(req, `/api/super-admin/content/faqs/${id}`);
}
