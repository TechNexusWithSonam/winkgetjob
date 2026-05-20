import { NextRequest } from "next/server";
import { adminDisputes } from "@/lib/admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const data = status && status !== "All"
    ? adminDisputes.filter((d) => d.status === status)
    : [...adminDisputes];

  const counts = {
    Open: adminDisputes.filter((d) => d.status === "Open").length,
    "Under Review": adminDisputes.filter((d) => d.status === "Under Review").length,
    Escalated: adminDisputes.filter((d) => d.status === "Escalated").length,
    Resolved: adminDisputes.filter((d) => d.status === "Resolved").length,
  };

  return Response.json({ data, counts });
}
