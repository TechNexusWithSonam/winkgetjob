import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { mockUserStatusOverrides, MockUser } from "@/lib/mock-users";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await req.json().catch(() => ({})) as { status?: string };

  const backendRes = await proxySA(
    new NextRequest(req.url, { method: "PATCH", headers: req.headers, body: JSON.stringify(body) }),
    `/api/super-admin/users/${id}/status`,
  );
  if (backendRes.status === 200) return backendRes;

  if (body.status) {
    mockUserStatusOverrides.set(id, body.status as MockUser["status"]);
  }
  return NextResponse.json({ success: true, id, status: body.status });
}
