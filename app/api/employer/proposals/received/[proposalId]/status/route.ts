import { NextRequest } from "next/server";
import { receivedProposals } from "@/lib/employer/data";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ proposalId: string }> }
) {
  const { proposalId } = await params;
  const proposal = receivedProposals.find((p) => p.id === proposalId);
  if (!proposal) return Response.json({ error: "Proposal not found" }, { status: 404 });

  const body = await request.json() as { status: typeof proposal.status };
  if (!body.status) return Response.json({ error: "status required" }, { status: 400 });
  proposal.status = body.status;
  return Response.json(proposal);
}
