import { NextRequest } from "next/server";
import { adminUsers } from "@/lib/admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const filter = searchParams.get("filter") ?? "All";
  const search = (searchParams.get("search") ?? "").toLowerCase();

  let data = [...adminUsers];

  if (filter !== "All") {
    data = data.filter((u) => u.status === filter || u.role === filter);
  }

  if (search) {
    data = data.filter((u) =>
      [u.name, u.email, u.id].some((v) => v.toLowerCase().includes(search))
    );
  }

  const stats = {
    total: adminUsers.length,
    flagged: adminUsers.filter((u) => u.status === "Flagged").length,
    suspended: adminUsers.filter((u) => u.status === "Suspended").length,
    pending: adminUsers.filter((u) => u.status === "Pending").length,
  };

  return Response.json({ data, stats });
}
