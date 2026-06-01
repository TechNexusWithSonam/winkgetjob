import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const DELETE = (req: NextRequest, { params }: { params: Promise<{ invitationId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/proposals/sent/${p.invitationId}`));
