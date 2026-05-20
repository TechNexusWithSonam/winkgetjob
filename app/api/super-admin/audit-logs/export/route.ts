import { NextRequest } from "next/server";
import { auditLogs } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const severity = searchParams.get("severity");
  const search = searchParams.get("search")?.toLowerCase();

  let data = [...auditLogs];
  if (category) data = data.filter((l) => l.category === category);
  if (severity) data = data.filter((l) => l.severity === severity);
  if (search) data = data.filter((l) =>
    l.actor_name.toLowerCase().includes(search) ||
    l.action.toLowerCase().includes(search) ||
    l.target.toLowerCase().includes(search) ||
    l.id.toLowerCase().includes(search)
  );

  const headers = ["ID", "Timestamp", "Actor", "Actor Role", "Actor ID", "Action", "Target", "Category", "Severity", "IP Address", "Detail"];
  const rows = data.map((l) => [
    l.id,
    l.timestamp,
    l.actor_name,
    l.actor_role,
    l.actor_id,
    l.action,
    l.target,
    l.category,
    l.severity,
    l.ip_address,
    l.detail ?? "",
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\r\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="audit-logs-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
