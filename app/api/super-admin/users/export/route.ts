import { NextRequest } from "next/server";
import { platformUsers } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const status = searchParams.get("status");

  let data = [...platformUsers];
  if (type) data = data.filter((u) => u.type === type);
  if (status) data = data.filter((u) => u.status === status);

  const headers = ["ID", "Name", "Email", "Type", "Status", "Location", "Jobs / Hires", "Total Earnings (INR)", "Joined At", "Last Active"];
  const rows = data.map((u) => [
    u.id,
    u.name,
    u.email,
    u.type,
    u.status,
    u.location,
    String(u.jobs_or_hires),
    String(u.total_earnings_inr),
    u.joined_at,
    u.last_active_at,
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\r\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="users-export-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
