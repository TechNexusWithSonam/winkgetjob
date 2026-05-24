import { receivedReviews } from "@/lib/employer/data";

export async function GET() {
  const avgRating = receivedReviews.length > 0
    ? receivedReviews.reduce((s, r) => s + r.rating, 0) / receivedReviews.length
    : 0;

  const breakdown = [
    { label: "Payment Timeliness", value: 4.9 },
    { label: "Clear Requirements", value: 4.7 },
    { label: "Communication", value: 4.8 },
    { label: "Fair Expectations", value: 4.6 },
  ];

  return Response.json({ avgRating, totalReviews: receivedReviews.length, breakdown });
}
