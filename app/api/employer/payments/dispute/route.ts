import { NextRequest } from "next/server";
import { escrowContracts } from "@/lib/employer/data";

export async function POST(req: NextRequest) {
  const body = await req.json() as {
    contractId: string;
    reason: string;
    description: string;
  };

  const { contractId, reason, description } = body;

  if (!contractId || !reason?.trim() || !description?.trim()) {
    return Response.json({ success: false, message: "contractId, reason, and description are required." }, { status: 400 });
  }

  const contract = escrowContracts.find((c) => c.id === contractId);
  if (!contract) {
    return Response.json({ success: false, message: "Contract not found." }, { status: 404 });
  }

  contract.status = "Disputed";

  return Response.json({
    success: true,
    message: "Dispute raised. Our team will review and respond within 24–48 hours.",
    disputeId: `DISP-${Date.now()}`,
    contractId,
  });
}
