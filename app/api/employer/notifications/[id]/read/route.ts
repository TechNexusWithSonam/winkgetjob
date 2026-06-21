import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const backendRes = await proxyEmployer(req, `/api/employer/notifications/${id}/read`);
  if (backendRes.status === 200 || backendRes.status === 204) return backendRes;
  return NextResponse.json({ success: true });
}
