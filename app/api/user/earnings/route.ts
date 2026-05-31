import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    summary: { totalEarned: 0, thisMonth: 0, lastMonth: 0, pending: 0, withdrawn: 0, available: 0 },
    chart: [],
  });
}
