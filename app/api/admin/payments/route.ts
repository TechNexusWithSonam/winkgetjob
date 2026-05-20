import { NextRequest } from "next/server";
import { adminTransactions } from "@/lib/admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const data = status && status !== "All"
    ? adminTransactions.filter((t) => t.status === status)
    : [...adminTransactions];

  const summary = {
    pending: adminTransactions.filter((t) => t.status === "Pending Verification").length,
    suspicious: adminTransactions.filter((t) => t.status === "Suspicious" || t.status === "Flagged").length,
    cleared: adminTransactions.filter((t) => t.status === "Verified" || t.status === "Completed").length,
    totalPendingAmt: adminTransactions
      .filter((t) => t.status === "Pending Verification")
      .reduce((s, t) => s + t.amount, 0),
  };

  return Response.json({ data, summary });
}
