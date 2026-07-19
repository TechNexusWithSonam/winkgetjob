import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

type Ctx = { params: Promise<{ expId: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { expId } = await params;
  return proxyUser(req, `/api/user/profile/experience/${expId}`);
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { expId } = await params;
  return proxyUser(req, `/api/user/profile/experience/${expId}`);
}
