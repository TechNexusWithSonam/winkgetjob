import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    summary: { total_held_inr: 0, pending_release_inr: 0, flagged_count: 0, total_released_inr: 0 },
    data: [],
    total: 0,
    page: 1,
    limit: 25,
  });
}
