import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const MOCK_TRANSACTIONS = [
  { id: "tx-001", description: "Escrow funded — React Dashboard Development", amount: 75000, type: "Funded", date: "12 Jun 2026", ref: "ESC-2026-001" },
  { id: "tx-002", description: "Milestone 1 released — Arjun Mehta", amount: 25000, type: "Released", date: "18 Jun 2026", ref: "REL-2026-001" },
  { id: "tx-003", description: "Escrow funded — Node.js API Integration", amount: 45000, type: "Funded", date: "05 Jun 2026", ref: "ESC-2026-002" },
  { id: "tx-004", description: "Platform fee — React Dashboard", amount: 1875, type: "Fee", date: "12 Jun 2026", ref: "FEE-2026-001" },
  { id: "tx-005", description: "Full payment released — UI/UX Design System", amount: 30000, type: "Released", date: "10 Jun 2026", ref: "REL-2026-002" },
  { id: "tx-006", description: "Platform fee — UI/UX Design System", amount: 750, type: "Fee", date: "10 Jun 2026", ref: "FEE-2026-002" },
  { id: "tx-007", description: "Escrow funded — UI/UX Design System", amount: 30000, type: "Funded", date: "01 Jun 2026", ref: "ESC-2026-003" },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/payments/transactions");
  if (backendRes.status === 200) return backendRes;

  const { searchParams } = new URL(req.url);
  const typeFilter = searchParams.get("type") ?? "All";

  const filtered = typeFilter === "All"
    ? MOCK_TRANSACTIONS
    : MOCK_TRANSACTIONS.filter((tx) => tx.type === typeFilter);

  const totalReleased = MOCK_TRANSACTIONS
    .filter((tx) => tx.type === "Released")
    .reduce((sum, tx) => sum + tx.amount, 0);

  return NextResponse.json({ data: filtered, totalReleased });
}
