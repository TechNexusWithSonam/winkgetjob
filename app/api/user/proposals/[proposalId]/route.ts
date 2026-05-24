import { NextRequest, NextResponse } from "next/server";
import { userProposals } from "@/lib/user/data";

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ proposalId: string }> }) {
  const { proposalId } = await params;
  const idx = userProposals.findIndex((p) => p.id === proposalId);
  if (idx === -1) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Proposal not found", status: 404 } }, { status: 404 });
  if (userProposals[idx].status !== "pending") {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Only pending proposals can be withdrawn", status: 403 } }, { status: 403 });
  }
  userProposals[idx] = { ...userProposals[idx], status: "withdrawn" };
  return NextResponse.json({ status: "withdrawn" });
}
