import { NextRequest } from "next/server";
import { adminDisputes, type DisputeStatus } from "@/lib/admin/data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const dispute = adminDisputes.find((d) => d.id === id);
  if (!dispute) {
    return Response.json({ error: { message: "Dispute not found", status: 404 } }, { status: 404 });
  }
  return Response.json(dispute);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json() as { action: "note" | "under_review" | "escalate"; note?: string };

  const dispute = adminDisputes.find((d) => d.id === id);
  if (!dispute) {
    return Response.json({ error: { message: "Dispute not found", status: 404 } }, { status: 404 });
  }

  if (body.action === "note") {
    if (!body.note?.trim()) {
      return Response.json({ error: { message: "Note cannot be empty", status: 400 } }, { status: 400 });
    }
    const timestamp = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    const noteText = `${timestamp} — ${body.note.trim()}`;
    dispute.adminNotes.push(noteText);
  } else if (body.action === "under_review") {
    dispute.status = "Under Review" as DisputeStatus;
  } else if (body.action === "escalate") {
    dispute.status = "Escalated" as DisputeStatus;
    dispute.escalated = true;
  } else {
    return Response.json({ error: { message: "Invalid action", status: 400 } }, { status: 400 });
  }

  return Response.json(dispute);
}
