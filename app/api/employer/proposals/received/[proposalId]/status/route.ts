import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

type Ctx = { params: Promise<{ proposalId: string }> };

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { proposalId } = await params;
  const body = await req.json().catch(() => ({}));
  const cloned = new NextRequest(req.url, { method: "PATCH", headers: req.headers, body: JSON.stringify(body) });
  const backendRes = await proxyEmployer(cloned, `/api/employer/proposals/${proposalId}/status`);
  if (backendRes.status === 200 || backendRes.status === 204) return backendRes;
  return NextResponse.json({ success: true, status: body.status });
}
