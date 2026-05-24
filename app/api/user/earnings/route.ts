import { NextResponse } from "next/server";
import { earningsChart, earningsSummary } from "@/lib/user/data";

export async function GET() {
  return NextResponse.json({
    summary: earningsSummary,
    chart: earningsChart.map((e) => ({ period: e.month, amount: e.amount })),
  });
}
