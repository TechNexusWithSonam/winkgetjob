import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { updateCompany, deleteCompany } from "@/lib/mock-content";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const res = await proxySA(req, `/api/super-admin/content/companies/${id}`);
  if (res.status === 200) return res;
  const body = await req.json().catch(() => ({})) as { name?: string };
  if (!body.name?.trim()) return NextResponse.json({ error: "name required" }, { status: 400 });
  const updated = updateCompany(Number(id), body.name.trim());
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: updated });
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const res = await proxySA(req, `/api/super-admin/content/companies/${id}`);
  if (res.status === 200 || res.status === 204) return res;
  deleteCompany(Number(id));
  return new NextResponse(null, { status: 204 });
}
