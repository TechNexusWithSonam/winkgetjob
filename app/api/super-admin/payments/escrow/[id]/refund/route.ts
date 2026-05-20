import { escrowContracts, transactions, addAuditEntry } from "@/lib/super-admin/data";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const contract = escrowContracts.find((c) => c.id === id);
  if (!contract) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Contract not found", status: 404 } }, { status: 404 });
  }
  if (contract.status === "Released" || contract.status === "Refunded") {
    return Response.json(contract); // idempotent
  }

  const actioned_at = new Date().toISOString();
  const refund_amount = contract.total_amount_inr - contract.released_amount_inr;
  const transaction_id = `TXN-${1050 + transactions.length}`;
  contract.status = "Refunded";
  contract.is_flagged = false;
  contract.last_activity_at = actioned_at;

  transactions.unshift({ id: transaction_id, type: "Refunded", contract_id: contract.contract_id, party_name: contract.employer_name, amount_inr: refund_amount, created_at: actioned_at, actioned_by: "ADM-001" });

  addAuditEntry({ timestamp: actioned_at, actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001", action: "Refunded escrow payment", target: `${contract.contract_id} (₹${refund_amount.toLocaleString("en-IN")})`, category: "Payment", severity: "Critical", ip_address: "192.168.1.1", detail: null });

  return Response.json({ contract_id: id, status: "Refunded", refunded_amount_inr: refund_amount, transaction_id, actioned_by: "ADM-001", actioned_at });
}
