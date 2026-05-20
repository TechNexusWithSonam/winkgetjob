import { NextRequest } from "next/server";
import { disputes, addAuditEntry, Resolution } from "@/lib/super-admin/data";

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const { resolution, notes } = body as { resolution: Resolution; notes?: string };

  const dispute = disputes.find((d) => d.id === id);
  if (!dispute) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Dispute not found", status: 404 } }, { status: 404 });
  }
  if (dispute.status === "Resolved") {
    return Response.json({ error: { code: "CONFLICT", message: "Dispute is already resolved", status: 409 } }, { status: 409 });
  }

  const resolved_at = new Date().toISOString();
  dispute.status = "Resolved";
  dispute.resolution = resolution;
  dispute.resolved_by = "ADM-001";
  dispute.resolved_at = resolved_at;
  dispute.timeline[2].completed = true;
  dispute.timeline[2].date = resolved_at.slice(0, 10);
  dispute.timeline[3].completed = true;
  dispute.timeline[3].date = resolved_at.slice(0, 10);

  addAuditEntry({
    timestamp: resolved_at,
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Resolved dispute", target: `${id} — ${dispute.contract_title}`,
    category: "Dispute", severity: "Warning", ip_address: "192.168.1.1",
    detail: notes ? `Resolution: ${resolution}. Notes: ${notes}` : `Resolution: ${resolution}`,
  });

  return Response.json({ id, status: "Resolved", resolution, resolved_by: "ADM-001", resolved_at });
}
