import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  return proxySA(req, `/api/super-admin/settings/feature/${id}`);
}
