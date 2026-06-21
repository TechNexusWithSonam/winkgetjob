import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { updateAdmin } from "@/lib/mock-admins";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const body = await req.json().catch(() => ({})) as {
    name?: string; email?: string; role?: string; password?: string;
  };

  const backendRes = await proxySA(
    new NextRequest(req.url, { method: "PUT", headers: req.headers, body: JSON.stringify(body) }),
    `/api/super-admin/admins/${id}`,
  );
  if (backendRes.status === 200) return backendRes;

  const updated = updateAdmin(id, body);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}
