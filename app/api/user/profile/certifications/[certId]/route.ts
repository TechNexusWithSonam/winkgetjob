import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

type Ctx = { params: Promise<{ certId: string }> };

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { certId } = await params;
  return proxyUser(req, `/api/user/profile/certifications/${certId}`);
}
