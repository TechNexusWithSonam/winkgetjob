import { platformUsers, disputes, escrowContracts } from "@/lib/super-admin/data";

export async function GET() {
  const totalUsers = platformUsers.length;
  const openDisputes = disputes.filter((d) => d.status !== "Resolved").length;
  const escalatedDisputes = disputes.filter((d) => d.is_escalated).length;
  const escrowHeld = escrowContracts
    .filter((c) => !["Released", "Refunded"].includes(c.status))
    .reduce((s, c) => s + (c.total_amount_inr - c.released_amount_inr), 0);

  return Response.json({
    total_users: { value: totalUsers, change_this_week: 312, direction: "up" },
    active_jobs: { value: 1847, change_today: 89, direction: "up" },
    escrow_held_inr: { value: escrowHeld, change_today: 1800000, direction: "up" },
    open_disputes: { value: openDisputes, escalated_count: escalatedDisputes, direction: openDisputes > 5 ? "up" : "down" },
  });
}
