import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { getMockUsersWithStatus, filterMockUsers, clearAllMockUsers } from "@/lib/mock-users";

export async function GET(req: NextRequest) {
  const backendRes = await proxySA(req, "/api/super-admin/users");
  if (backendRes.status === 200) return backendRes;

  const { searchParams } = new URL(req.url);
  const page   = Math.max(1, Number(searchParams.get("page")  ?? 1));
  const limit  = Math.min(500, Math.max(1, Number(searchParams.get("limit") ?? 20)));
  const type   = searchParams.get("type")   ?? undefined;
  const status = searchParams.get("status") ?? undefined;
  const search = searchParams.get("search") ?? undefined;

  const all      = getMockUsersWithStatus();
  const filtered = filterMockUsers(all, type, status, search);
  const total    = filtered.length;
  const pages    = Math.ceil(total / limit) || 1;
  const data     = filtered.slice((page - 1) * limit, page * limit);

  const stats = {
    total_active:      all.filter((u) => u.status === "Active").length,
    total_job_seekers: all.filter((u) => u.type   === "Job Seeker").length,
    total_employers:   all.filter((u) => u.type   === "Employer").length,
    total_suspended:   all.filter((u) => u.status === "Suspended").length,
    total_pending:     all.filter((u) => u.status === "Pending").length,
    total_flagged:     all.filter((u) => u.status === "Flagged").length,
  };

  return NextResponse.json({ data, stats, total, pages, page, limit });
}

export async function DELETE(req: NextRequest) {
  const backendRes = await proxySA(req, "/api/super-admin/users", "DELETE");
  if (backendRes.status === 200 || backendRes.status === 204) return backendRes;

  clearAllMockUsers();
  return NextResponse.json({ success: true, message: "All users cleared" });
}
