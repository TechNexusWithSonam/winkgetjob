import { pendingReviews } from "@/lib/employer/data";

export async function GET() {
  return Response.json({ data: pendingReviews });
}
