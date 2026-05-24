import { NextRequest, NextResponse } from "next/server";
import { userProposals } from "@/lib/user/data";

export async function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get("status");
  const filtered = status ? userProposals.filter((p) => p.status === status) : userProposals;
  return NextResponse.json({
    data: filtered,
    page: 1,
    limit: 20,
    total: filtered.length,
    counts: {
      pending: userProposals.filter((p) => p.status === "pending").length,
      accepted: userProposals.filter((p) => p.status === "accepted").length,
      rejected: userProposals.filter((p) => p.status === "rejected").length,
      withdrawn: userProposals.filter((p) => p.status === "withdrawn").length,
    },
  });
}
