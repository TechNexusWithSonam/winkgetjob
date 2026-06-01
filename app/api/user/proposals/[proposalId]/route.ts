import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";
export const DELETE = (req: NextRequest, { params }: { params: Promise<{ proposalId: string }> }) =>
  params.then(p => proxyUser(req, `/api/user/proposals/${p.proposalId}`));
