import { NextRequest } from "next/server";
import { reportData, type ReportType } from "@/lib/admin/data";

type AdminRole = "Admin" | "Moderator" | "Finance";

const ROLE_ALLOWED: Record<AdminRole, ReportType[]> = {
  Admin:     ["User Growth", "Job Activity", "Dispute Summary", "Transaction Overview", "Escrow Status", "Moderation Activity"],
  Moderator: ["User Growth", "Job Activity", "Dispute Summary", "Moderation Activity", "Content Flags"],
  Finance:   ["Transaction Overview", "Financial Revenue", "Escrow Status"],
};

export async function POST(request: NextRequest) {
  const body = await request.json() as { report_id: string; role?: AdminRole };
  const { report_id, role = "Admin" } = body;

  const allowed: string[] = ROLE_ALLOWED[role] ?? [];
  if (!allowed.includes(report_id)) {
    return Response.json(
      { error: { code: "INSUFFICIENT_PERMISSION", message: "Report not permitted for this role", status: 403 } },
      { status: 403 }
    );
  }

  const data = reportData[report_id as ReportType];
  if (!data) {
    return Response.json({ error: { message: "Report not found", status: 404 } }, { status: 404 });
  }

  return Response.json({
    report_id,
    label: report_id,
    generated_at: new Date().toISOString(),
    role_scope: role,
    data,
  });
}
