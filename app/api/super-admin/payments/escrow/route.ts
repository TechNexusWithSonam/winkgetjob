import { NextRequest } from "next/server";
import { escrowContracts } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const flagged = searchParams.get("flagged");
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.max(1, Number(searchParams.get("limit") ?? 25));

  let data = [...escrowContracts];
  if (status) data = data.filter((c) => c.status === status);
  if (flagged === "true") data = data.filter((c) => c.is_flagged);

  const total = data.length;
  const paged = data.slice((page - 1) * limit, page * limit);

  const held = escrowContracts.filter((c) => !["Released", "Refunded"].includes(c.status));
  const pendingRelease = escrowContracts.filter((c) => c.status === "Pending Release");

  return Response.json({
    summary: {
      total_held_inr: held.reduce((s, c) => s + (c.total_amount_inr - c.released_amount_inr), 0),
      pending_release_inr: pendingRelease.reduce((s, c) => s + c.total_amount_inr, 0),
      flagged_count: escrowContracts.filter((c) => c.is_flagged).length,
      total_released_inr: escrowContracts.filter((c) => c.status === "Released").reduce((s, c) => s + c.released_amount_inr, 0),
    },
    data: paged,
    total,
    page,
    limit,
  });
}
