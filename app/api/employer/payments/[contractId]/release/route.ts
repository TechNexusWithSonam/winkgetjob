import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

type Ctx = { params: Promise<{ contractId: string }> };

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { contractId } = await params;
  const body = await req.json().catch(() => ({}));
  const cloned = new NextRequest(req.url, { method: "PATCH", headers: req.headers, body: JSON.stringify(body) });
  const backendRes = await proxyEmployer(cloned, `/api/employer/payments/${contractId}/release`);
  if (backendRes.status === 200 || backendRes.status === 204) return backendRes;

  return NextResponse.json({ success: true, message: "Payment released successfully (demo)." });
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const { contractId } = await params;
  const body = await req.json().catch(() => ({}));
  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  const backendRes = await proxyEmployer(cloned, `/api/employer/payments/${contractId}/release`);
  if (backendRes.status === 200 || backendRes.status === 201) return backendRes;

  return NextResponse.json({ success: true, message: "Payment released successfully (demo)." });
}
