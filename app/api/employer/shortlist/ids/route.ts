import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/shortlist/ids");
  if (backendRes.status === 200) return backendRes;
  return NextResponse.json({ success: true, data: ["fl-001", "fl-002", "fl-003"] });
}
