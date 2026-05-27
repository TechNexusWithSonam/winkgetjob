import { NextRequest } from "next/server";
import { escrowContracts, escrowTransactions } from "@/lib/employer/data";

export async function POST(req: NextRequest) {
  const body = await req.json() as {
    contractId: string;
    amount: number;
    paymentMethodId?: string;
  };

  const { contractId, amount } = body;

  if (!contractId || !amount || amount <= 0) {
    return Response.json({ success: false, message: "contractId and a valid amount are required." }, { status: 400 });
  }

  const isNew = contractId === "new";
  let contract = escrowContracts.find((c) => c.id === contractId);

  if (!isNew && !contract) {
    return Response.json({ success: false, message: "Contract not found." }, { status: 404 });
  }

  const platformFee = Math.round(amount * 0.025);

  escrowTransactions.unshift({
    id: `TXN-${Date.now()}`,
    description: `Escrow funded — ${contract?.jobTitle ?? "New Contract"}`,
    amount,
    type: "Funded",
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    ref: `TXN-FUND-${Date.now()}`,
  });

  escrowTransactions.unshift({
    id: `FEE-${Date.now()}`,
    description: "Platform fee",
    amount: platformFee,
    type: "Fee",
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    ref: `FEE-${Date.now()}`,
  });

  return Response.json({
    success: true,
    message: `₹${amount.toLocaleString("en-IN")} funded to escrow. Platform fee: ₹${platformFee.toLocaleString("en-IN")}.`,
    amountFunded: amount,
    platformFee,
  });
}
