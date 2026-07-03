import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

type Ctx = { params: Promise<{ applicationId: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const { applicationId } = await params;
  return proxyEmployer(req, `/api/employer/applications/${applicationId}`);
}
