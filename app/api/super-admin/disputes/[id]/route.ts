import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { mockDisputes } from "@/lib/mock-disputes";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await proxySA(req, `/api/super-admin/disputes/${id}`);
  if (res.status === 200) return res;
  const dispute = mockDisputes.find((d) => d.id === id);
  if (!dispute) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(dispute);
}
