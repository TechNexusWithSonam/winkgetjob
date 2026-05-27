import { NextRequest, NextResponse } from "next/server";
import { earningsSummary, earningsTransactions } from "@/lib/user/data";

export async function POST(req: NextRequest) {
  const body = await req.json() as { amount: number; bankAccountId?: string };
  const { amount } = body;

  if (!amount || amount <= 0) {
    return NextResponse.json({ success: false, message: "Invalid withdrawal amount." }, { status: 400 });
  }

  if (amount > earningsSummary.availableBalance) {
    return NextResponse.json({ success: false, message: "Insufficient available balance." }, { status: 400 });
  }

  earningsSummary.availableBalance -= amount;

  const txn = {
    id: `TXN-${Date.now()}`,
    ref: `WD-${Date.now()}`,
    type: "withdrawal" as const,
    label: "Bank withdrawal",
    client: "ICICI Bank ****4321",
    amount: `−₹${amount.toLocaleString("en-IN")}`,
    amountRaw: -amount,
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    status: "Processing",
    statusColor: "bg-blue-100 text-blue-700",
  };
  earningsTransactions.unshift(txn);

  return NextResponse.json({
    success: true,
    message: "Withdrawal initiated. Funds will be credited within 1–2 business days.",
    transaction: txn,
    availableBalance: earningsSummary.availableBalance,
  });
}
