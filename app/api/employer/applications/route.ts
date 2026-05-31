import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    counts: { all: 0, pending: 0, shortlisted: 0, accepted: 0, rejected: 0 },
    jobTitles: [],
  });
}
