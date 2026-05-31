import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    counts: { open: 0, under_review: 0, escalated: 0, resolved: 0 },
    total: 0,
    page: 1,
    limit: 25,
  });
}
