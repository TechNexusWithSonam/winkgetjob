import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    total_users: { value: 0, change_this_week: 0, direction: "up" },
    active_jobs: { value: 0, change_today: 0, direction: "up" },
    escrow_held_inr: { value: 0, change_today: 0, direction: "up" },
    open_disputes: { value: 0, escalated_count: 0, direction: "down" },
  });
}
