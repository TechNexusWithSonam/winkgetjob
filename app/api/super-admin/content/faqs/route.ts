import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxySA(req, "/api/super-admin/content/faqs");
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { question?: string; answer?: string };
  if (!body.question?.trim() || !body.answer?.trim()) {
    return NextResponse.json({ error: "question and answer are required" }, { status: 400 });
  }

  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  return proxySA(cloned, "/api/super-admin/content/faqs");
}
