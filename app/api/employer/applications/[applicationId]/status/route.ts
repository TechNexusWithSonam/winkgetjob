import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const STATUS_MAP: Record<string, string> = {
  Pending: "pending",
  Shortlisted: "shortlisted",
  Accepted: "accepted",
  Rejected: "rejected",
};

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ applicationId: string }> }) {
  const { applicationId } = await params;
  const body = await req.json().catch(() => ({}));
  const normalized = {
    ...body,
    status: STATUS_MAP[body.status as string] ?? (body.status as string)?.toLowerCase?.() ?? body.status,
  };
  const proxyReq = new NextRequest(req.url, {
    method: "PATCH",
    headers: req.headers,
    body: JSON.stringify(normalized),
  });
  return proxyEmployer(proxyReq, `/api/employer/applications/${applicationId}/status`);
}
