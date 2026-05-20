import { NextRequest } from "next/server";
import { auditLogs } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") ?? 7)));

  const items = auditLogs.slice(0, limit).map((log) => {
    const diffMs = Date.now() - new Date(log.timestamp).getTime();
    const diffMin = Math.floor(diffMs / 60000);
    const relative_time =
      diffMin < 1 ? "just now" :
      diffMin < 60 ? `${diffMin} min ago` :
      diffMin < 1440 ? `${Math.floor(diffMin / 60)} hr ago` :
      `${Math.floor(diffMin / 1440)} days ago`;

    const typeMap: Record<string, string> = {
      Payment: "payment", Admin: "admin", Dispute: "dispute",
      Settings: "settings", System: "system", User: "user",
    };
    const severityMap: Record<string, string> = {
      Info: "info", Warning: "warning", Critical: "danger",
    };

    return {
      timestamp: log.timestamp,
      relative_time,
      actor: log.actor_name,
      action: log.action,
      target: log.target,
      type: typeMap[log.category] ?? "system",
      severity: severityMap[log.severity] ?? "info",
    };
  });

  return Response.json({ items });
}
