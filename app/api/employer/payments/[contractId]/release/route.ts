import { NextRequest } from "next/server";
import { escrowContracts, escrowTransactions } from "@/lib/employer/data";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ contractId: string }> }
) {
  const { contractId } = await params;
  const body = await req.json() as { amount?: number };

  const contract = escrowContracts.find((c) => c.id === contractId);
  if (!contract) {
    return Response.json({ error: "Contract not found." }, { status: 404 });
  }

  const releaseAmount = body.amount ?? (contract.totalAmount - contract.releasedAmount);

  if (releaseAmount <= 0) {
    return Response.json({ error: "Nothing to release." }, { status: 400 });
  }

  contract.releasedAmount += releaseAmount;
  contract.status = contract.releasedAmount >= contract.totalAmount ? "Released" : "Held";

  escrowTransactions.unshift({
    id: `TXN-${Date.now()}`,
    description: `Milestone released — ${contract.freelancer.name}`,
    amount: releaseAmount,
    type: "Released",
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    ref: `TXN-REL-${Date.now()}`,
  });

  return Response.json({ success: true, contract });
}
