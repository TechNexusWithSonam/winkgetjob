import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";
import { userProposals } from "@/lib/user/data";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ proposalId: string }> }
) {
  const { proposalId } = await params;
  // Always use in-memory data (proxy to real backend when available)
  const proposal = userProposals.find((p) => p.id === proposalId);
  if (!proposal) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(proposal);
}

export const DELETE = (req: NextRequest, { params }: { params: Promise<{ proposalId: string }> }) =>
  params.then(p => proxyUser(req, `/api/user/proposals/${p.proposalId}`));
