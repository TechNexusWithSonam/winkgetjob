import { NextRequest } from "next/server";
import { proxyPublic } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxyPublic(req, `/api/v1/employers/${id}/jobs`);
}
