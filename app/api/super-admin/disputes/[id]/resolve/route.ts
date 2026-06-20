import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { resolveDispute, Resolution } from "@/lib/mock-disputes";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({})) as { resolution?: string; notes?: string };

  const res = await proxySA(
    new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) }),
    `/api/super-admin/disputes/${id}/resolve`,
  );
  if (res.status === 200) return res;

  const updated = resolveDispute(id, (body.resolution ?? "Release to Freelancer") as Resolution, body.notes ?? "");
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}
