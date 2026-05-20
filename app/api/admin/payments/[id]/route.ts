import { NextRequest } from "next/server";
import { adminTransactions } from "@/lib/admin/data";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json() as { action: "verify" | "flag"; note?: string };

  const txn = adminTransactions.find((t) => t.id === id);
  if (!txn) {
    return Response.json({ error: { message: "Transaction not found", status: 404 } }, { status: 404 });
  }

  if (body.action === "verify") {
    txn.status = "Verified";
    delete txn.flagNote;
  } else if (body.action === "flag") {
    if (!body.note?.trim()) {
      return Response.json({ error: { message: "Flag note is required", status: 400 } }, { status: 400 });
    }
    txn.status = "Flagged";
    txn.flagNote = body.note.trim();
  } else {
    return Response.json({ error: { message: "Invalid action", status: 400 } }, { status: 400 });
  }

  return Response.json(txn);
}
