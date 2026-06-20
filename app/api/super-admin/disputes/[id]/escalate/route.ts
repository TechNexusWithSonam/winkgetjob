import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { escalateDispute } from "@/lib/mock-disputes";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const res = await proxySA(
    new NextRequest(req.url, { method: "POST", headers: req.headers }),
    `/api/super-admin/disputes/${id}/escalate`,
  );
  if (res.status === 200) return res;

  const updated = escalateDispute(id);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}
