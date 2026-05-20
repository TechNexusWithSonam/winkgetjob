import { NextRequest } from "next/server";
import { auditLogs } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const severity = searchParams.get("severity");
  const search = searchParams.get("search")?.toLowerCase();
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.max(1, Number(searchParams.get("limit") ?? 50));

  let data = [...auditLogs];
  if (category) data = data.filter((l) => l.category === category);
  if (severity) data = data.filter((l) => l.severity === severity);
  if (search) data = data.filter((l) =>
    l.actor_name.toLowerCase().includes(search) ||
    l.action.toLowerCase().includes(search) ||
    l.target.toLowerCase().includes(search) ||
    l.id.toLowerCase().includes(search)
  );
  if (from) data = data.filter((l) => l.timestamp >= from);
  if (to) data = data.filter((l) => l.timestamp <= to + "T23:59:59Z");

  const total = data.length;
  const paged = data.slice((page - 1) * limit, page * limit);

  return Response.json({
    counts: {
      critical: auditLogs.filter((l) => l.severity === "Critical").length,
      warning: auditLogs.filter((l) => l.severity === "Warning").length,
      info: auditLogs.filter((l) => l.severity === "Info").length,
    },
    data: paged,
    total,
    page,
    limit,
  });
}
