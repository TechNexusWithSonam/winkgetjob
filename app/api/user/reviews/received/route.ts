import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    summary: { averageRating: 0, totalReviews: 0, distribution: { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 } },
    data: [],
    page: 1,
    limit: 20,
    total: 0,
  });
}
