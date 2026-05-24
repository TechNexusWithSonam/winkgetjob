import { escrowContracts } from "@/lib/employer/data";

export async function GET() {
  const totalEscrow = escrowContracts.reduce((s, c) => s + c.totalAmount - c.releasedAmount, 0);
  const pendingRelease = escrowContracts.filter((c) => c.status === "Pending Release").reduce((s, c) => s + (c.totalAmount - c.releasedAmount), 0);

  return Response.json({
    contracts: escrowContracts,
    summary: { totalEscrow, pendingRelease, heldCount: escrowContracts.filter(c => c.status === "Held").length },
  });
}
