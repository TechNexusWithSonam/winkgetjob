import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    contracts: [],
    summary: { totalEscrow: 0, pendingRelease: 0, heldCount: 0 },
  });
}
