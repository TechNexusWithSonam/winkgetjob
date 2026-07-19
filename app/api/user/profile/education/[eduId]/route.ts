import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

type Ctx = { params: Promise<{ eduId: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { eduId } = await params;
  return proxyUser(req, `/api/user/profile/education/${eduId}`);
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { eduId } = await params;
  return proxyUser(req, `/api/user/profile/education/${eduId}`);
}
