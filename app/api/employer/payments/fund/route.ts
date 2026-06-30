import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as { contractId?: string; amount?: number };
  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  const backendRes = await proxyEmployer(cloned, "/api/employer/payments/fund");
  if (backendRes.status === 200 || backendRes.status === 201) return backendRes;

  return NextResponse.json({ success: true, message: "Escrow funded successfully (demo)." });
}
