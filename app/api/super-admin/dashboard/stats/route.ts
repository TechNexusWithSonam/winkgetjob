import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { proxySA } from "@/lib/proxy";

const MOCK = {
  total_users:     { value: 1248, change_this_week: 24,     direction: "up"   },
  active_jobs:     { value: 342,  change_today: 8,          direction: "up"   },
  escrow_held_inr: { value: 12500000, change_today: 150000, direction: "up"   },
  open_disputes:   { value: 7,   escalated_count: 2,        direction: "down" },
};

export async function GET(req: NextRequest) {
  const store = await cookies();
  if (store.get("sa-token")?.value === "mock-sa-token-local-dev") {
    return NextResponse.json(MOCK);
  }
  return proxySA(req, "/api/super-admin/dashboard/stats");
}
