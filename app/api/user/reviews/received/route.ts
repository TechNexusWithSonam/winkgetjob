import { NextResponse } from "next/server";
import { receivedReviews } from "@/lib/user/data";

export async function GET() {
  const total = receivedReviews.length;
  const avgRating = total > 0 ? receivedReviews.reduce((s, r) => s + r.rating, 0) / total : 0;
  const distribution: Record<string, number> = { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 };
  for (const r of receivedReviews) distribution[String(r.rating)] = (distribution[String(r.rating)] ?? 0) + 1;
  return NextResponse.json({
    summary: { averageRating: Math.round(avgRating * 10) / 10, totalReviews: total, distribution },
    data: receivedReviews,
    page: 1,
    limit: 20,
    total,
  });
}
