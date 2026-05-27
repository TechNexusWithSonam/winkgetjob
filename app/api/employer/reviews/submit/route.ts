import { NextRequest } from "next/server";
import { pendingReviews } from "@/lib/employer/data";

export async function POST(req: NextRequest) {
  const body = await req.json() as {
    projectId: string;
    freelancerId?: string;
    ratings: Record<string, number>;
    feedback: string;
  };

  const { projectId, ratings, feedback } = body;

  if (!projectId || !ratings || !feedback || feedback.trim().length < 20) {
    return Response.json({ success: false, message: "Invalid review data." }, { status: 400 });
  }

  const overallRating = Math.round(
    Object.values(ratings).reduce((a, b) => a + b, 0) / Object.values(ratings).length
  );

  // Remove from pending list
  const idx = pendingReviews.findIndex((p) => p.id === projectId);
  if (idx !== -1) pendingReviews.splice(idx, 1);

  return Response.json({
    success: true,
    message: "Review submitted successfully.",
    overallRating,
  });
}
