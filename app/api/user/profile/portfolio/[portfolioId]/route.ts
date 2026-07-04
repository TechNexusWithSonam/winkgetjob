import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

type Ctx = { params: Promise<{ portfolioId: string }> };

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { portfolioId } = await params;
  return proxyUser(req, `/api/user/profile/portfolio/${portfolioId}`);
}
