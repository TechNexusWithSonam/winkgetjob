import { sentInvitations } from "@/lib/employer/data";

export async function GET() {
  const counts = {
    pending: sentInvitations.filter((s) => s.status === "pending").length,
    accepted: sentInvitations.filter((s) => s.status === "accepted").length,
    declined: sentInvitations.filter((s) => s.status === "declined").length,
  };
  return Response.json({ data: sentInvitations, counts });
}
