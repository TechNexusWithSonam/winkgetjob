import { NextRequest, NextResponse } from "next/server";
import { userJobs } from "@/lib/user/data";

export async function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get("status");
  const filtered = status ? userJobs.filter((j) => j.status === status) : userJobs;
  return NextResponse.json({
    data: filtered,
    page: 1,
    limit: 20,
    total: filtered.length,
    counts: {
      active: userJobs.filter((j) => j.status === "active").length,
      completed: userJobs.filter((j) => j.status === "completed").length,
      cancelled: userJobs.filter((j) => j.status === "cancelled").length,
    },
  });
}
