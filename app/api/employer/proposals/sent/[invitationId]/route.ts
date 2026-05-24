import { NextRequest } from "next/server";
import { sentInvitations } from "@/lib/employer/data";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ invitationId: string }> }
) {
  const { invitationId } = await params;
  const idx = sentInvitations.findIndex((s) => s.id === invitationId);
  if (idx === -1) return Response.json({ error: "Invitation not found" }, { status: 404 });
  sentInvitations.splice(idx, 1);
  return Response.json({ success: true });
}
