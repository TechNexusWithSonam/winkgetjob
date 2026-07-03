import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxySA(req, `/api/super-admin/content/categories/${id}`);
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxySA(req, `/api/super-admin/content/categories/${id}`);
}
