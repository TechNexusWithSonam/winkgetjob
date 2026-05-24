import { NextRequest } from "next/server";
import { escrowTransactions } from "@/lib/employer/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") ?? "All";

  const filtered = type === "All" ? escrowTransactions : escrowTransactions.filter((t) => t.type === type);
  const totalReleased = escrowTransactions.filter((t) => t.type === "Released").reduce((s, t) => s + t.amount, 0);

  return Response.json({ data: filtered, totalReleased });
}
