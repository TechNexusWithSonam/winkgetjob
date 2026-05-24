import { NextRequest } from "next/server";

type AdminRole = "Admin" | "Moderator" | "Finance";

const CATALOG = [
  { id: "User Growth",         label: "User Growth",         description: "New registrations, role distribution, and churn over time",          category: "Platform",    roles: ["Admin", "Moderator"] },
  { id: "Job Activity",        label: "Job Activity",        description: "Job postings, applications, fill rate, and category breakdown",        category: "Platform",    roles: ["Admin", "Moderator"] },
  { id: "Dispute Summary",     label: "Dispute Summary",     description: "Dispute trends, resolution times, escalation rates by category",       category: "Operations",  roles: ["Admin", "Moderator"] },
  { id: "Transaction Overview",label: "Transaction Overview",description: "Escrow funded, released, and refunded volumes by period",              category: "Finance",     roles: ["Admin", "Finance"] },
  { id: "Financial Revenue",   label: "Financial Revenue",   description: "Platform fee revenue, breakdowns by tier, and projections",           category: "Finance",     roles: ["Finance"] },
  { id: "Escrow Status",       label: "Escrow Status",       description: "Active contracts, held amounts, aging analysis",                      category: "Finance",     roles: ["Admin", "Finance"] },
  { id: "Moderation Activity", label: "Moderation Activity", description: "Flags raised, disputes managed, actions taken by admins",             category: "Operations",  roles: ["Admin", "Moderator"] },
  { id: "Content Flags",       label: "Content Flags",       description: "Flagged users, flagged listings, and moderator actions",               category: "Operations",  roles: ["Moderator"] },
] as const;

export function GET(request: NextRequest) {
  const role = (request.nextUrl.searchParams.get("role") ?? "Admin") as AdminRole;

  const available = CATALOG
    .filter((r) => (r.roles as readonly string[]).includes(role))
    .map(({ id, label, description, category }) => ({ id, label, description, category }));

  const restricted = CATALOG
    .filter((r) => !(r.roles as readonly string[]).includes(role))
    .map(({ id, label, description, category, roles }) => ({
      id, label, description, category,
      reason: `${(roles as readonly string[]).join(" / ")} role required`,
    }));

  return Response.json({ available, restricted });
}
