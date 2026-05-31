import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    summary: { pending: 0, suspicious: 0, cleared: 0, totalPendingAmt: 0 },
  });
}
