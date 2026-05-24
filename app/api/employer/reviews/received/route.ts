import { receivedReviews } from "@/lib/employer/data";

export async function GET() {
  return Response.json({ data: receivedReviews });
}
