import { NextRequest } from "next/server";
import { reportData, type ReportType } from "@/lib/admin/data";

const REPORT_CATALOG = [
  { id: "User Growth", roles: ["Admin", "Moderator"], category: "Platform", desc: "New registrations, role distribution, and churn over time" },
  { id: "Job Activity", roles: ["Admin", "Moderator"], category: "Platform", desc: "Job postings, applications, fill rate, and category breakdown" },
  { id: "Dispute Summary", roles: ["Admin", "Moderator"], category: "Operations", desc: "Dispute trends, resolution times, escalation rates by category" },
  { id: "Transaction Overview", roles: ["Admin", "Finance"], category: "Finance", desc: "Escrow funded, released, and refunded volumes by period" },
  { id: "Financial Revenue", roles: ["Finance"], category: "Finance", desc: "Platform fee revenue, breakdowns by tier, and projections" },
  { id: "Escrow Status", roles: ["Admin", "Finance"], category: "Finance", desc: "Active contracts, held amounts, aging analysis" },
  { id: "Moderation Activity", roles: ["Admin", "Moderator"], category: "Operations", desc: "Flags raised, disputes managed, actions taken by admins" },
  { id: "Content Flags", roles: ["Moderator"], category: "Operations", desc: "Flagged users, flagged listings, and moderator actions" },
];

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ type: string }> }
) {
  const { type } = await params;
  const reportType = decodeURIComponent(type) as ReportType;

  const meta = REPORT_CATALOG.find((r) => r.id === reportType);
  if (!meta) {
    return Response.json({ error: { message: "Report type not found", status: 404 } }, { status: 404 });
  }

  const data = reportData[reportType];
  if (!data) {
    return Response.json({ error: { message: "No data for this report", status: 404 } }, { status: 404 });
  }

  return Response.json({ meta, data });
}
