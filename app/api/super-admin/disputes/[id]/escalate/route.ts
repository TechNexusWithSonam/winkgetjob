import { disputes, addAuditEntry } from "@/lib/super-admin/data";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const dispute = disputes.find((d) => d.id === id);
  if (!dispute) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Dispute not found", status: 404 } }, { status: 404 });
  }
  if (dispute.is_escalated || dispute.status === "Resolved") {
    return Response.json({ error: { code: "CONFLICT", message: "Dispute cannot be escalated in its current state", status: 409 } }, { status: 409 });
  }

  const updated_at = new Date().toISOString();
  dispute.status = "Escalated";
  dispute.is_escalated = true;

  addAuditEntry({
    timestamp: updated_at,
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Escalated dispute", target: `${id} — ${dispute.contract_title}`,
    category: "Dispute", severity: "Critical", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ id, status: "Escalated", is_escalated: true, updated_at });
}
