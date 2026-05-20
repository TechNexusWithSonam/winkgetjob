import { NextRequest } from "next/server";
import { disputes } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.max(1, Number(searchParams.get("limit") ?? 25));

  let data = [...disputes];
  if (status) data = data.filter((d) => d.status === status);

  const total = data.length;
  const paged = data.slice((page - 1) * limit, page * limit);

  const list = paged.map(({ employer_id: _ei, freelancer_id: _fi, timeline: _tl, ...d }) => ({
    ...d,
    employer_name: d.employer_name,
    freelancer_name: d.freelancer_name,
  }));

  return Response.json({
    data: list,
    counts: {
      open: disputes.filter((d) => d.status === "Open").length,
      under_review: disputes.filter((d) => d.status === "Under Review").length,
      escalated: disputes.filter((d) => d.status === "Escalated").length,
      resolved: disputes.filter((d) => d.status === "Resolved").length,
    },
    total,
    page,
    limit,
  });
}
