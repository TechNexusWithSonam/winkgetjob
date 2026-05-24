import { NextRequest } from "next/server";
import { receivedProposals } from "@/lib/employer/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? "all";

  const filtered = status === "all" ? receivedProposals : receivedProposals.filter((p) => p.status === status);

  const counts = {
    new: receivedProposals.filter((p) => p.status === "new").length,
    shortlisted: receivedProposals.filter((p) => p.status === "shortlisted").length,
    accepted: receivedProposals.filter((p) => p.status === "accepted").length,
    rejected: receivedProposals.filter((p) => p.status === "rejected").length,
  };

  return Response.json({ data: filtered, counts });
}
