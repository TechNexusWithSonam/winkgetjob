import { NextRequest } from "next/server";
import { transactions } from "@/lib/super-admin/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const contract_id = searchParams.get("contract_id");
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.max(1, Number(searchParams.get("limit") ?? 25));

  let data = [...transactions];
  if (type) data = data.filter((t) => t.type === type);
  if (contract_id) data = data.filter((t) => t.contract_id === contract_id);

  const total = data.length;
  const paged = data.slice((page - 1) * limit, page * limit);
  return Response.json({ data: paged, total, page, limit });
}
