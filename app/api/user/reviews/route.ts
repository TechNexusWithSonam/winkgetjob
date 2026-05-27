import { NextRequest, NextResponse } from "next/server";
import { pendingReviews, receivedReviews } from "@/lib/user/data";

export async function POST(req: NextRequest) {
  const body = await req.json() as {
    jobId: string;
    ratings: Record<string, number>;
    feedback: string;
  };

  const { jobId, ratings, feedback } = body;

  if (!jobId || !ratings || !feedback || feedback.trim().length < 20) {
    return NextResponse.json({ success: false, message: "Invalid review data." }, { status: 400 });
  }

  const overallRating = Math.round(
    Object.values(ratings).reduce((a, b) => a + b, 0) / Object.values(ratings).length
  );

  // Remove from pending
  const idx = pendingReviews.findIndex((p) => p.id === jobId);
  if (idx !== -1) pendingReviews.splice(idx, 1);

  return NextResponse.json({
    success: true,
    message: "Review submitted successfully.",
    overallRating,
  });
}
