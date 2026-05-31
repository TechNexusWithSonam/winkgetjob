import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    stats: { activeJobs: 0, overdueJobs: 0, totalHoursLogged: 0, avgProgress: 0 },
    jobs: [],
    notifications: [],
  });
}
