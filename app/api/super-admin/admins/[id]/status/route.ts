import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { mockAdminList, AdminStatus } from "@/lib/mock-admins";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await req.json().catch(() => ({})) as { status?: string };

  const backendRes = await proxySA(
    new NextRequest(req.url, { method: "PATCH", headers: req.headers, body: JSON.stringify(body) }),
    `/api/super-admin/admins/${id}/status`,
  );
  if (backendRes.status === 200) return backendRes;

  const admin = mockAdminList.find((a) => a.id === id);
  if (!admin) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (body.status) {
    admin.status = body.status as AdminStatus;
  }
  return NextResponse.json({ success: true, id, status: admin.status });
}
