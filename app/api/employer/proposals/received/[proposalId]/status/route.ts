import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const PATCH = (req: NextRequest, { params }: { params: Promise<{ proposalId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/proposals/${p.proposalId}/status`));
