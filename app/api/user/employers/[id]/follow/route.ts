import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxyUser(req, `/api/user/employers/${id}/follow`);
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxyUser(req, `/api/user/employers/${id}/follow`);
}
