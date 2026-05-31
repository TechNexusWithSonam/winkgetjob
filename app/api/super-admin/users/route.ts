import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    stats: { total_active: 0, total_job_seekers: 0, total_employers: 0, total_suspended: 0 },
    total: 0,
    page: 1,
    limit: 25,
  });
}
