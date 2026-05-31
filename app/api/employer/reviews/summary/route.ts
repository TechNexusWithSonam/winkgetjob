import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    avgRating: 0,
    totalReviews: 0,
    breakdown: [
      { label: "Payment Timeliness", value: 0 },
      { label: "Clear Requirements", value: 0 },
      { label: "Communication", value: 0 },
      { label: "Fair Expectations", value: 0 },
    ],
  });
}
