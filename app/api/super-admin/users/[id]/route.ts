import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { deleteMockUser } from "@/lib/mock-users";

type Ctx = { params: Promise<{ id: string }> };

export const GET = (req: NextRequest, { params }: Ctx) =>
  params.then((p) => proxySA(req, `/api/super-admin/users/${p.id}`));

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const backendRes = await proxySA(req, `/api/super-admin/users/${id}`, "DELETE");
  if (backendRes.status === 200 || backendRes.status === 204) return backendRes;

  const deleted = deleteMockUser(id);
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true });
}
