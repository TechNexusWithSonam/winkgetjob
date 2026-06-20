import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { getMockUsersWithStatus, filterMockUsers } from "@/lib/mock-users";

function escCsv(v: string | number) {
  const s = String(v);
  return s.includes(",") || s.includes('"') || s.includes("\n")
    ? `"${s.replace(/"/g, '""')}"`
    : s;
}

export async function GET(req: NextRequest) {
  const backendRes = await proxySA(req, "/api/super-admin/users/export");
  if (backendRes.status === 200) return backendRes;

  const { searchParams } = new URL(req.url);
  const type   = searchParams.get("type")   ?? undefined;
  const status = searchParams.get("status") ?? undefined;
  const search = searchParams.get("search") ?? undefined;

  const rows = filterMockUsers(getMockUsersWithStatus(), type, status, search);

  const csvHeaders = ["ID", "Name", "Email", "Type", "Status", "Location", "Jobs/Hires", "Earnings(INR)", "Joined", "Last Active"];
  const lines = [
    csvHeaders.join(","),
    ...rows.map((u) =>
      [u.id, u.name, u.email, u.type, u.status, u.location, u.jobs_or_hires, u.total_earnings_inr, u.joined_at, u.last_active_at]
        .map(escCsv)
        .join(","),
    ),
  ];

  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="users-export-${date}.csv"`,
    },
  });
}
