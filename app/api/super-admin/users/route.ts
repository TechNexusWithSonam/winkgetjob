import { NextRequest } from "next/server";
import { platformUsers } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const status = searchParams.get("status");
  const search = searchParams.get("search")?.toLowerCase();
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.max(1, Number(searchParams.get("limit") ?? 25));

  let data = [...platformUsers];
  if (type) data = data.filter((u) => u.type === type);
  if (status) data = data.filter((u) => u.status === status);
  if (search) data = data.filter((u) =>
    u.name.toLowerCase().includes(search) ||
    u.email.toLowerCase().includes(search) ||
    u.id.toLowerCase().includes(search)
  );

  const total = data.length;
  const paged = data.slice((page - 1) * limit, page * limit);

  return Response.json({
    data: paged,
    stats: {
      total_active: platformUsers.filter((u) => u.status === "Active").length,
      total_job_seekers: platformUsers.filter((u) => u.type === "Job Seeker").length,
      total_employers: platformUsers.filter((u) => u.type === "Employer").length,
      total_suspended: platformUsers.filter((u) => u.status === "Suspended").length,
    },
    total,
    page,
    limit,
  });
}
